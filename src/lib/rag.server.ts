import {
  GatewayError,
  PaymentRequiredError,
  RateLimitError,
  generateEmbeddings,
  streamResponse,
} from "@lovable.dev/ai-gateway";
import type { Json } from "@/integrations/supabase/types";
import knowledgeBase from "./fridgechef-kb.json";
import { summariseFridge, type RagChatRequest } from "./rag-context";

// The RAG pipeline behind the FridgeChef AI Assistant:
// question -> embedding -> vector search in kb_documents -> context + fridge -> LLM answer.

// Swap these two slugs to change provider/model. Stored vectors must be re-embedded
// (and the vector column resized) if the embedding model changes.
const CHAT_MODEL = "openai/gpt-6-astra";
const EMBEDDING_MODEL = "google/gemini-embedding-2";

const MATCH_COUNT = 6;
const MAX_CONTEXT_DOCS = 8;
const HISTORY_LIMIT = 10;

type KbDocument = {
  source_key: string;
  doc_type: string;
  title: string;
  content: string;
  metadata: Record<string, Json>;
};

export type RagSource = {
  title: string;
  type: string;
  recipe_id: number | null;
  similarity: number;
};

export type RagResult =
  | { success: true; answer: string; sources: RagSource[]; conversation_id: string }
  | { success: false; error: string; code: string; status: number };

async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

const toVector = (values: number[]) => `[${values.join(",")}]`;

async function embed(texts: string[]): Promise<number[][]> {
  const result = await generateEmbeddings({ model: EMBEDDING_MODEL, input: texts });
  return result.data.map((row) => row.embedding as number[]);
}

// Remembered per server instance so the comparison runs once, not on every message.
let kbSyncedFor: string | null = null;

/**
 * Keeps the vector database equal to the bundled recipe data: new or edited chunks are
 * embedded again, removed ones are deleted. Runs when the data file changes.
 */
export async function ensureKnowledgeBase(): Promise<{ embedded: number; removed: number }> {
  const docs = knowledgeBase.documents as KbDocument[];
  const hashed = await Promise.all(
    docs.map(async (doc) => ({
      doc,
      hash: await sha256(JSON.stringify([EMBEDDING_MODEL, doc.doc_type, doc.title, doc.content, doc.metadata])),
    })),
  );
  const fingerprint = await sha256(hashed.map((h) => `${h.doc.source_key}:${h.hash}`).join("|"));
  if (kbSyncedFor === fingerprint) return { embedded: 0, removed: 0 };

  const admin = await getAdmin();
  const { data: existing, error } = await admin.from("kb_documents").select("source_key, content_hash");
  if (error) throw new Error(`Knowledge base read failed: ${error.message}`);

  const stored = new Map((existing ?? []).map((row) => [row.source_key, row.content_hash]));
  const changed = hashed.filter((h) => stored.get(h.doc.source_key) !== h.hash);
  const wanted = new Set(docs.map((d) => d.source_key));
  const stale = [...stored.keys()].filter((key) => !wanted.has(key));

  for (let i = 0; i < changed.length; i += 20) {
    const batch = changed.slice(i, i + 20);
    const vectors = await embed(batch.map((h) => `${h.doc.title}\n${h.doc.content}`));
    const rows = batch.map((h, index) => ({
      source_key: h.doc.source_key,
      doc_type: h.doc.doc_type,
      title: h.doc.title,
      content: h.doc.content,
      metadata: h.doc.metadata,
      content_hash: h.hash,
      embedding: toVector(vectors[index] ?? []),
      updated_at: new Date().toISOString(),
    }));
    const { error: upsertError } = await admin.from("kb_documents").upsert(rows, { onConflict: "source_key" });
    if (upsertError) throw new Error(`Knowledge base write failed: ${upsertError.message}`);
  }

  if (stale.length > 0) {
    const { error: deleteError } = await admin.from("kb_documents").delete().in("source_key", stale);
    if (deleteError) throw new Error(`Knowledge base cleanup failed: ${deleteError.message}`);
  }

  kbSyncedFor = fingerprint;
  return { embedded: changed.length, removed: stale.length };
}

type Retrieved = {
  source_key: string;
  doc_type: string;
  title: string;
  content: string;
  metadata: Json;
  similarity: number;
};

async function retrieve(queries: string[]): Promise<Retrieved[]> {
  const admin = await getAdmin();
  const vectors = await embed(queries);
  const results = await Promise.all(
    vectors.map((vector) =>
      admin.rpc("match_kb_documents", { query_embedding: toVector(vector), match_count: MATCH_COUNT }),
    ),
  );
  const best = new Map<string, Retrieved>();
  for (const { data, error } of results) {
    if (error) throw new Error(`Vector search failed: ${error.message}`);
    for (const row of data ?? []) {
      const seen = best.get(row.source_key);
      if (!seen || row.similarity > seen.similarity) best.set(row.source_key, row);
    }
  }
  return [...best.values()].sort((a, b) => b.similarity - a.similarity).slice(0, MAX_CONTEXT_DOCS);
}

const INSTRUCTIONS = `You are the FridgeChef AI Assistant, a friendly kitchen and recipe helper inside the FridgeChef website.

Ground rules:
- Answer from the CONTEXT you are given: the user's real fridge (MY FRIDGE), their preferences, and the RETRIEVED KNOWLEDGE from FridgeChef's recipe collection.
- Never claim the user has an ingredient that is not listed under usable ingredients in MY FRIDGE. Never suggest cooking with expired ingredients. If a recipe needs something they do not have, say exactly which ingredients are missing.
- When asked what to cook, prefer FridgeChef recipes from RETRIEVED KNOWLEDGE that use the user's ingredients, and prioritise ingredients that expire today or soon.
- Respect the user's diet preference, default servings and budget when they are given.
- For general cooking questions (substitutions, techniques, explaining a step, healthy or easy ideas) you may use general cooking knowledge; when an idea is not a FridgeChef recipe, say it is a general suggestion.
- If the fridge is empty and the question depends on it, say so and suggest adding items in My Fridge.
- If the question has nothing to do with food, cooking, ingredients, groceries or FridgeChef, politely say you can only help with kitchen topics and offer an example of what you can do. Use no sources then.
- Keep answers short and practical: at most about 150 words unless the user asks for full steps. Plain text only, no markdown symbols such as ** or #. Use short lines, and "1." style numbering or "- " dashes for lists.

Return JSON with:
- "answer": your reply to the user.
- "used_sources": the source keys (exactly as written in RETRIEVED KNOWLEDGE, e.g. "recipe:4") of only the chunks you actually relied on; an empty list if none.`;

const ANSWER_FORMAT = {
  type: "json_schema" as const,
  name: "assistant_reply",
  strict: true,
  schema: {
    type: "object",
    properties: {
      answer: { type: "string" },
      used_sources: { type: "array", items: { type: "string" } },
    },
    required: ["answer", "used_sources"],
    additionalProperties: false,
  },
};

async function generateAnswer(
  history: { role: "user" | "assistant"; content: string }[],
  prompt: string,
): Promise<{ answer: string; used_sources: string[] }> {
  const stream = await streamResponse({
    model: CHAT_MODEL,
    instructions: INSTRUCTIONS,
    input: [...history, { role: "user" as const, content: prompt }],
    reasoning: { effort: "low" },
    text: { format: ANSWER_FORMAT },
  });

  // Read the stream to its end on the server; the browser gets one JSON response.
  let text = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") text += event.delta;
  }

  const parsed: unknown = JSON.parse(text);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("answer" in parsed) ||
    typeof parsed.answer !== "string" ||
    parsed.answer.trim() === ""
  ) {
    throw new Error("The AI returned an empty answer");
  }
  const used =
    "used_sources" in parsed && Array.isArray(parsed.used_sources)
      ? parsed.used_sources.filter((v): v is string => typeof v === "string")
      : [];
  return { answer: parsed.answer.trim(), used_sources: used };
}

function failure(error: unknown): RagResult {
  if (error instanceof PaymentRequiredError) {
    return {
      success: false,
      status: 402,
      code: "ai_credits_exhausted",
      error: "The AI Assistant has run out of AI credits. Please try again once credits are topped up.",
    };
  }
  if (error instanceof RateLimitError) {
    return {
      success: false,
      status: 429,
      code: "ai_busy",
      error: "The AI Assistant is busy right now. Please wait a moment and try again.",
    };
  }
  if (error instanceof GatewayError) {
    console.error("[rag-chat] AI gateway error", error.code, error.httpStatus, error.ids);
    const missingKey = error.code === "configuration_error" || error.code === "authentication_error";
    return {
      success: false,
      status: missingKey ? 503 : 502,
      code: missingKey ? "ai_not_configured" : "ai_unavailable",
      error: missingKey
        ? "The AI Assistant is not configured yet: its AI key is missing or invalid."
        : "The AI service could not answer right now. Please try again.",
    };
  }
  console.error("[rag-chat] failed", error);
  return {
    success: false,
    status: 500,
    code: "server_error",
    error: "Something went wrong while preparing your answer. Please try again.",
  };
}

export async function answerQuestion(input: RagChatRequest): Promise<RagResult> {
  try {
    const today = input.today ?? new Date().toISOString().slice(0, 10);
    const conversationId = input.conversation_id ?? crypto.randomUUID();
    const fridge = summariseFridge(input.fridge ?? [], today);

    await ensureKnowledgeBase();

    // Two searches: one for the question itself, one for what is actually in the fridge,
    // so "what can I cook?" retrieves recipes that match real ingredients.
    const queries = [input.message];
    if (fridge.usable.length > 0) {
      const first = [...fridge.expiring, ...fridge.usable.filter((n) => !fridge.expiring.includes(n))];
      queries.push(`Recipes that use these ingredients: ${first.slice(0, 40).join(", ")}`);
    }

    const admin = await getAdmin();
    const [retrieved, historyResult] = await Promise.all([
      retrieve(queries),
      input.conversation_id
        ? admin
            .from("chat_messages")
            .select("role, content")
            .eq("conversation_id", conversationId)
            .order("created_at", { ascending: false })
            .limit(HISTORY_LIMIT)
        : Promise.resolve({ data: [], error: null }),
    ]);
    if (historyResult.error) throw new Error(`History read failed: ${historyResult.error.message}`);

    const history = (historyResult.data ?? [])
      .reverse()
      .map((m) => ({ role: m.role === "assistant" ? ("assistant" as const) : ("user" as const), content: m.content }));

    const profile = input.profile;
    const preferences = profile
      ? [
          profile.diet ? `Diet preference: ${profile.diet}` : null,
          profile.servings ? `Default servings: ${profile.servings}` : null,
          profile.budget ? `Budget per meal: ₹${profile.budget}` : null,
        ]
          .filter(Boolean)
          .join(". ")
      : "";

    const prompt = [
      "CONTEXT",
      `Today's date: ${today}`,
      "",
      "MY FRIDGE (the user's real ingredients, soonest expiry first):",
      fridge.text,
      "",
      `USER PREFERENCES: ${preferences || "none set"}`,
      "",
      "RETRIEVED KNOWLEDGE (most relevant FridgeChef data for this question):",
      ...retrieved.map((doc) => `[source: ${doc.source_key}] (${doc.doc_type})\n${doc.content}`),
      "",
      `QUESTION: ${input.message}`,
    ].join("\n");

    const reply = await generateAnswer(history, prompt);

    const sources: RagSource[] = retrieved
      .filter((doc) => reply.used_sources.includes(doc.source_key))
      .map((doc) => {
        const meta = doc.metadata;
        const recipeId =
          meta && typeof meta === "object" && !Array.isArray(meta) && typeof meta["recipe_id"] === "number"
            ? meta["recipe_id"]
            : null;
        return {
          title: doc.title,
          type: doc.doc_type,
          recipe_id: recipeId,
          similarity: Math.round(doc.similarity * 1000) / 1000,
        };
      });

    const { error: saveError } = await admin.from("chat_messages").insert([
      { conversation_id: conversationId, role: "user", content: input.message },
      { conversation_id: conversationId, role: "assistant", content: reply.answer, sources },
    ]);
    if (saveError) console.error("[rag-chat] could not save chat history", saveError.message);

    return { success: true, answer: reply.answer, sources, conversation_id: conversationId };
  } catch (error) {
    return failure(error);
  }
}

export async function clearConversation(conversationId: string): Promise<boolean> {
  const admin = await getAdmin();
  const { error } = await admin.from("chat_messages").delete().eq("conversation_id", conversationId);
  if (error) console.error("[rag-chat] could not clear chat history", error.message);
  return !error;
}
