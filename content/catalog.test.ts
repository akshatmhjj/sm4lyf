import { describe, expect, it } from "vitest";
import { allTracks, catalog, features, projects, releases, releasesBy } from "./catalog";

describe("catalog data", () => {
  it("parses against the schema (import would throw otherwise)", () => {
    expect(releases.length).toBeGreaterThan(100);
  });

  it("has unique ids and slugs", () => {
    expect(new Set(releases.map((r) => r.id)).size).toBe(releases.length);
    expect(new Set(releases.map((r) => r.slug)).size).toBe(releases.length);
  });

  it("is sorted oldest first and nothing is dated after the research date", () => {
    const dates = releases.map((r) => r.date);
    expect([...dates].sort()).toEqual(dates);
    expect(dates.at(-1)! <= catalog.generatedAt).toBe(true);
  });

  it("every release cites at least one source", () => {
    for (const r of releases) expect(r.sources.length, r.title).toBeGreaterThan(0);
  });

  it("contains every studio project, in order", () => {
    expect(projects.map((p) => p.title)).toEqual([
      "2 Ka Pahada",
      "Bayaan",
      "न",
      "Nayaab",
      "Lunch Break",
      "SHAKTI",
      "Kshama",
      "DL91 FM",
      "Don't Try This At Home",
    ]);
  });

  it("matches known release dates", () => {
    const d = (t: string) => releases.find((r) => r.title === t)?.date;
    expect(d("Bayaan")).toBe("2018-12-28");
    expect(d("Nayaab")).toBe("2022-05-27");
    expect(d("Lunch Break")).toBe("2023-08-19");
    expect(d("DL91 FM")).toBe("2025-05-15");
    expect(d("Don't Try This At Home")).toBe("2026-11-20");
  });

  it("track counts match the official tracklists", () => {
    const t = (title: string) => releases.find((r) => r.title === title)?.tracks.length;
    expect(t("Bayaan")).toBe(12);
    expect(t("न")).toBe(10);
    expect(t("Nayaab")).toBe(16);
    expect(t("Lunch Break")).toBe(30);
    expect(t("DL91 FM")).toBe(30);
  });

  it("covers both members and features", () => {
    expect(releasesBy("encore").length).toBeGreaterThan(10);
    expect(releasesBy("calm").length).toBeGreaterThan(5);
    expect(features.length).toBeGreaterThan(40);
  });

  it("only uses official embeddable ids", () => {
    for (const t of allTracks) if (t.youtube) expect(t.youtube).toMatch(/^[\w-]{11}$/);
    for (const r of releases) if (r.spotifyAlbumId) expect(r.spotifyAlbumId).toMatch(/^[A-Za-z0-9]{22}$/);
  });
});
