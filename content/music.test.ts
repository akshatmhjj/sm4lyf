import { describe, expect, it } from "vitest";
import { releases } from "./catalog";
import { albums, slugify, songFor, songKey, songs } from "./music";

describe("songs", () => {
  it("merges singles that later appeared on a project", () => {
    const s = songs.find((x) => songKey(x.title) === "shaktimaan")!;
    expect(s.appearances.map((a) => a.release)).toEqual(["shaktimaan", "bayaan"]);
  });

  it("has unique, URL-safe slugs", () => {
    const slugs = songs.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });

  it("accounts for every track exactly once", () => {
    const appearances = songs.reduce((n, s) => n + s.appearances.length, 0);
    expect(appearances).toBe(releases.reduce((n, r) => n + r.tracks.length, 0));
  });

  it("links every album track back to a song", () => {
    for (const a of albums) for (const t of a.tracks) expect(songFor(t, a)).not.toBeNull();
  });

  it("slugifies names with symbols", () => {
    expect(slugify("Don't Try This At Home")).toBe("don-t-try-this-at-home");
    expect(slugify("KR$NA")).toBe("krsna");
  });
});

describe("albums", () => {
  it("includes duo and solo projects, oldest first", () => {
    expect(albums[0].slug).toBe("2-ka-pahada");
    expect(albums.some((a) => a.credit === "encore")).toBe(true);
    expect(albums.some((a) => a.credit === "calm")).toBe(true);
    const dates = albums.map((a) => a.date);
    expect([...dates].sort()).toEqual(dates);
  });
});
