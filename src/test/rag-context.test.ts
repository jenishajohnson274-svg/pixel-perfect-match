import { describe, expect, it } from "vitest";
import { fridgeStatus, ragChatRequestSchema, summariseFridge } from "@/lib/rag-context";

describe("fridge freshness rule (matches the Expiry Tracker)", () => {
  const today = "2026-12-10";
  it("classifies items by days left", () => {
    expect(fridgeStatus("2026-12-09", today).status).toBe("expired");
    expect(fridgeStatus("2026-12-10", today).status).toBe("today");
    expect(fridgeStatus("2026-12-13", today).status).toBe("soon");
    expect(fridgeStatus("2026-12-14", today).status).toBe("fresh");
  });

  it("never offers expired items as usable and lists expiring ones first", () => {
    const s = summariseFridge(
      [
        { name: "Onion", expiryDate: "2026-12-20" },
        { name: "Coriander Leaves", expiryDate: "2026-12-09" },
        { name: "Paneer", expiryDate: "2026-12-11" },
      ],
      today,
    );
    expect(s.usable).toEqual(["Paneer", "Onion"]);
    expect(s.expiring).toEqual(["Paneer"]);
  });
});

describe("assistant request validation", () => {
  it("rejects an empty message", () => {
    expect(ragChatRequestSchema.safeParse({ message: "   " }).success).toBe(false);
  });
  it("accepts a normal question", () => {
    expect(ragChatRequestSchema.safeParse({ message: "What can I cook with tomatoes?" }).success).toBe(true);
  });
});
