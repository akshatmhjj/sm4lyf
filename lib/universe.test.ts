import { describe, expect, it } from "vitest";
import { releases } from "../content/catalog";
import { LANES, canvasWidth, laneOf, lanesFor, layout, matches, passes, xOf, xOfYear, yearAt } from "./universe";

const all = LANES.map((l) => l.id);

describe("universe map", () => {
  it("puts every release in exactly one lane", () => {
    const placed = layout(releases, 560, all);
    expect(placed.size).toBe(releases.length);
  });

  it("routes features, solo and duo work to the right lanes", () => {
    expect(laneOf({ kind: "feature", credit: "encore" })).toBe("features");
    expect(laneOf({ kind: "single", credit: "calm" })).toBe("calm");
    expect(laneOf({ kind: "project", credit: "encore" })).toBe("encore");
    expect(laneOf({ kind: "album", credit: "duo" })).toBe("duo");
    expect(laneOf({ kind: "pre-duo", credit: "both" })).toBe("duo");
  });

  it("keeps every node inside the canvas", () => {
    const px = 300;
    for (const p of layout(releases, px, all).values()) {
      expect(p.x - p.size / 2).toBeGreaterThan(0);
      expect(p.x + p.size / 2).toBeLessThan(canvasWidth(px));
    }
  });

  it("maps dates to x and back", () => {
    expect(yearAt(xOfYear(2019.5, 700), 700)).toBeCloseTo(2019.5);
    expect(xOf("2020-01-01", 500)).toBeCloseTo(xOfYear(2020, 500), 0);
  });

  it("hides lanes that are switched off", () => {
    const placed = layout(releases, 560, ["features"]);
    expect([...placed.values()].every((p) => p.lane === "features")).toBe(true);
  });

  it("searches titles, artists and track names", () => {
    const r = { title: "Nayaab", artists: "Seedhe Maut", project: null, tracks: [{ title: "Raat Ki Rani", artists: "Seedhe Maut" }] };
    expect(matches(r, "raat rani")).toBe(true);
    expect(matches(r, "SEEDHE")).toBe(true);
    expect(matches(r, "bayaan")).toBe(false);
    expect(matches(r, "  ")).toBe(true);
  });

  it("shows only Encore's solo features under Encore + Features", () => {
    const shown = releases.filter((r) => passes(r, ["encore"], ["features"]));
    expect(shown.length).toBeGreaterThan(0);
    expect(shown.every((r) => r.kind === "feature" && r.credit === "encore")).toBe(true);
  });

  it("keeps duo features out of the Calm filter and vice versa", () => {
    const calm = releases.filter((r) => passes(r, ["calm"], ["features"]));
    expect(calm.every((r) => r.credit === "calm")).toBe(true);
    const duo = releases.filter((r) => passes(r, ["duo"], ["features"]));
    expect(duo.every((r) => r.credit === "duo")).toBe(true);
  });

  it("every release passes with all filters on", () => {
    expect(releases.every((r) => passes(r, ["duo", "encore", "calm"], ["own", "features"]))).toBe(true);
  });

  it("only shows lanes that can have something in them", () => {
    expect(lanesFor(["encore"], ["features"])).toEqual(["features"]);
    expect(lanesFor(["calm", "duo"], ["own"])).toEqual(["duo", "calm"]);
    expect(lanesFor(["duo", "encore", "calm"], ["own", "features"])).toEqual(["duo", "encore", "calm", "features"]);
  });
});
