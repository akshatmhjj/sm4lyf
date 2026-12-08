/**
 * Guest verses: every song where seedhe maut, Encore ABJ or Calm feature on someone else's track,
 * grouped by the artist whose song it is (the first name on the credit).
 */
import { formatDate } from "./catalog";
import { fmtDuration, songs, type Song } from "./music";

const OURS = /^(seedhe maut|encore abj|calm|dl91 era)$/i;

/** "Dee MC feat. Yungsta & Seedhe Maut" → "Dee MC"; "Pataka Boys (PAV4N, …) feat. …" → "Pataka Boys". */
export function hostOf(artists: string) {
  const names = artists
    .replace(/\s*\([^)]*\)/g, "")
    .split(/\s*(?:,|&|\bfeat\.|\bft\.)\s*/i)
    .map((n) => n.trim())
    .filter(Boolean);
  return names.find((n) => !OURS.test(n)) ?? names[0] ?? artists;
}

export type FeatureSong = {
  slug: string;
  title: string;
  artists: string;
  credit: Song["credit"];
  year: string;
  dateLabel: string;
  artwork: string | null;
  duration: string | null;
  preview: string | null;
};

export type Host = { name: string; songs: FeatureSong[] };

export const featureSongs: FeatureSong[] = songs
  .filter((s) => s.feature)
  .map((s) => ({
    slug: s.slug,
    title: s.title,
    artists: s.artists,
    credit: s.credit,
    year: s.date.slice(0, 4),
    dateLabel: formatDate(s),
    artwork: s.artwork,
    duration: fmtDuration(s.durationMs),
    preview: s.preview,
  }));

/** Hosts with the most songs first, then A–Z; each host's songs newest first. */
export const hosts: Host[] = (() => {
  const map = new Map<string, FeatureSong[]>();
  for (const f of featureSongs) {
    const h = hostOf(f.artists);
    map.set(h, [...(map.get(h) ?? []), f]);
  }
  return [...map]
    .map(([name, list]) => ({ name, songs: list.sort((a, b) => b.year.localeCompare(a.year)) }))
    .sort((a, b) => b.songs.length - a.songs.length || a.name.localeCompare(b.name));
})();
