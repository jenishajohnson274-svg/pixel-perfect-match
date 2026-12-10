import { z } from "zod";

// Client-safe request shape and fridge rules for the AI Assistant.

const fridgeItemSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.string().trim().max(40).optional(),
  quantity: z
    .union([z.string(), z.number()])
    .transform((v) => String(v).slice(0, 20))
    .optional(),
  unit: z.string().trim().max(20).optional(),
  expiryDate: z.string().trim().max(10).optional(),
});

export const ragChatRequestSchema = z.object({
  message: z.string().trim().min(1, "Please type a message first.").max(400),
  conversation_id: z.uuid().optional(),
  today: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  fridge: z.array(fridgeItemSchema).max(150).optional(),
  profile: z
    .object({
      name: z.string().trim().max(60).optional(),
      diet: z.string().trim().max(40).optional(),
      servings: z.number().min(1).max(50).optional(),
      budget: z.number().min(0).max(100000).optional(),
    })
    .optional(),
});

export type RagChatRequest = z.infer<typeof ragChatRequestSchema>;
export type FridgeItem = z.infer<typeof fridgeItemSchema>;

export type FridgeStatus = "expired" | "today" | "soon" | "fresh" | "no-date";

function parseYmd(value: string | undefined): number | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (y === undefined || m === undefined || d === undefined) return null;
  return Date.UTC(y, m - 1, d);
}

/**
 * Same freshness rule as the site's Expiry Tracker: past its date = expired,
 * the date itself = expiring today, 1 to 3 days left = expiring soon, otherwise fresh.
 */
export function fridgeStatus(
  expiryDate: string | undefined,
  today: string,
): { status: FridgeStatus; daysLeft: number | null } {
  const target = parseYmd(expiryDate);
  const now = parseYmd(today);
  if (target === null || now === null) return { status: "no-date", daysLeft: null };
  const daysLeft = Math.round((target - now) / 86400000);
  if (daysLeft < 0) return { status: "expired", daysLeft };
  if (daysLeft === 0) return { status: "today", daysLeft };
  if (daysLeft <= 3) return { status: "soon", daysLeft };
  return { status: "fresh", daysLeft };
}

export type FridgeSummary = {
  text: string;
  usable: string[];
  expiring: string[];
};

export function summariseFridge(items: FridgeItem[], today: string): FridgeSummary {
  const rows = items
    .map((item) => ({ item, ...fridgeStatus(item.expiryDate, today) }))
    .sort((a, b) => (a.daysLeft ?? 9999) - (b.daysLeft ?? 9999));

  const usable = rows.filter((r) => r.status !== "expired");
  const expiring = rows.filter((r) => r.status === "today" || r.status === "soon");
  const expired = rows.filter((r) => r.status === "expired");

  const line = (r: (typeof rows)[number]) => {
    const amount = [r.item.quantity, r.item.unit].filter(Boolean).join(" ");
    const when =
      r.status === "no-date"
        ? "no expiry date"
        : r.status === "expired"
          ? `EXPIRED ${Math.abs(r.daysLeft ?? 0)} day(s) ago`
          : r.status === "today"
            ? "expires TODAY"
            : r.status === "soon"
              ? `expires in ${r.daysLeft} day(s) - use soon`
              : `fresh, ${r.daysLeft} days left`;
    const date = r.item.expiryDate ? ` (${r.item.expiryDate})` : "";
    return `- ${r.item.name}${amount ? `: ${amount}` : ""}${r.item.category ? ` [${r.item.category}]` : ""} - ${when}${date}`;
  };

  const text =
    items.length === 0
      ? "The user's fridge is empty: no ingredients have been added in My Fridge."
      : [
          `Usable ingredients (${usable.length}):`,
          ...usable.map(line),
          ...(expired.length > 0
            ? [`Expired ingredients - do NOT cook with these (${expired.length}):`, ...expired.map(line)]
            : []),
        ].join("\n");

  return {
    text,
    usable: usable.map((r) => r.item.name),
    expiring: expiring.map((r) => r.item.name),
  };
}
