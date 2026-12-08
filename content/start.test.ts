import { describe, expect, it } from "vitest";
import { allPicks, resolvePick, startChapters } from "./start";

describe("where to start", () => {
  it("every pick is a real song on the release it names", () => {
    const missing = allPicks.filter((p) => !resolvePick(p));
    expect(missing).toEqual([]);
  });

  it("every chapter has five songs, each with a preview, and no song twice", () => {
    for (const c of startChapters) {
      expect(c.songs).toHaveLength(5);
      for (const s of c.songs) expect(s.preview, `${c.id}: ${s.title}`).toBeTruthy();
    }
    const slugs = startChapters.flatMap((c) => c.songs.map((s) => s.slug));
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
