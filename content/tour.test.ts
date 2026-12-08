import { describe, expect, it } from "vitest";
import { CITIES, LEGS } from "./tour";

describe("tour", () => {
  it("every show has a real date, a city on the map and a source", () => {
    for (const leg of LEGS) {
      expect(leg.source.url).toMatch(/^https:\/\//);
      for (const s of leg.shows) {
        expect(s.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(s.date))).toBe(false);
        expect(CITIES[s.city], `${leg.id}: ${s.city}`).toBeDefined();
      }
    }
  });

  it("each leg runs in date order", () => {
    for (const leg of LEGS) {
      const dates = leg.shows.map((s) => s.date);
      expect(dates).toEqual([...dates].sort());
    }
  });

  it("matches the announced counts: 23 world dates, 15 India dates", () => {
    expect(LEGS.find((l) => l.id === "smx-world")!.shows).toHaveLength(23);
    expect(LEGS.find((l) => l.id === "smx-india")!.shows).toHaveLength(15);
  });
});
