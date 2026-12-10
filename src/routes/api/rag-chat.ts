import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ragChatRequestSchema } from "@/lib/rag-context";
import { answerQuestion, clearConversation } from "@/lib/rag.server";

// POST /api/rag-chat: the FridgeChef AI Assistant's chat window posts each message here.
// DELETE /api/rag-chat?conversation_id=...: "Start fresh chat" removes that conversation's history.
export const Route = createFileRoute("/api/rag-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json(
            { success: false, code: "invalid_request", error: "The request was not valid JSON.", sources: [] },
            { status: 400 },
          );
        }

        const parsed = ragChatRequestSchema.safeParse(body);
        if (!parsed.success) {
          const first = parsed.error.issues[0];
          const onMessage = first?.path[0] === "message";
          return Response.json(
            {
              success: false,
              code: "invalid_request",
              error: onMessage
                ? "Please type a question of up to 400 characters."
                : "The request was not in the expected format.",
              sources: [],
            },
            { status: 400 },
          );
        }

        const result = await answerQuestion(parsed.data);
        if (!result.success) {
          return Response.json(
            { success: false, code: result.code, error: result.error, sources: [] },
            { status: result.status, headers: { "Cache-Control": "no-store" } },
          );
        }
        return Response.json(result, { headers: { "Cache-Control": "no-store" } });
      },

      DELETE: async ({ request }) => {
        const id = z.uuid().safeParse(new URL(request.url).searchParams.get("conversation_id"));
        if (!id.success) {
          return Response.json({ success: false, code: "invalid_request" }, { status: 400 });
        }
        const ok = await clearConversation(id.data);
        return Response.json({ success: ok }, { status: ok ? 200 : 500 });
      },
    },
  },
});
