import { describe, expect, it } from "vitest";
import { DROPS, merch, productUrl } from "./merch";

describe("merch", () => {
  it("links every piece to the official store, once each", () => {
    expect(new Set(merch.map((m) => m.handle)).size).toBe(merch.length);
    for (const m of merch) expect(productUrl(m)).toMatch(/^https:\/\/maal\.seedhemaut\.com\/products\/[a-z0-9-]+$/);
  });

  it("puts every piece in a known drop, with a store photo and a price", () => {
    const ids = new Set<string>(DROPS.map((d) => d.id));
    for (const m of merch) {
      expect(ids.has(m.drop)).toBe(true);
      expect(m.image).toMatch(/^https:\/\/cdn\.shopify\.com\//);
      expect(m.price).toBeGreaterThan(0);
    }
  });
});
