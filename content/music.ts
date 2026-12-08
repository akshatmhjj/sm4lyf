/**
 * Songs and albums, derived from the catalogue.
 *
 * A song that came out as a single and again on a project (Shaktimaan → Bayaan,
 * 11K → Lunch Break…) is one song with several appearances, so /music lists 213
 * songs rather than 228 tracks.
 */
import { releases, type Release, type Track } from "./catalog";
import { eras } from "./eras";

export const ALBUM_KINDS = new Set<Release["kind"]>(["album", "mixtape", "ep", "compilation", "project"]);

export type Appearance = {
  release: string;
  releaseTitle: string;
  kind: Release["kind"];
  date: string;
  n: number | null;
  artwork: string | null;
  isAlbum: boolean;
};

export type Song = {
  slug: string;
  title: string;
  artists: string;
  credit: Release["credit"];
  /** True when the song is a feature on someone else's release. */
  feature: boolean;
  date: string;
  datePrecision: Release["datePrecision"];
  verified: boolean;
  artwork: string | null;
  durationMs: number | null;
  preview: string | null;
  youtube: string | null;
  appleTrackId: number | null;
  spotifyAlbumId: string | null;
  appearances: Appearance[];
};

/** Title without "(feat. …)" / "[Remix]" style suffixes, lower-cased - the key that merges duplicates. */
export function songKey(title: string) {
  return title
    .replace(/\s*[([].*?[)\]]/g, "")
    .toLowerCase()
    .trim();
}

export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\$/g, "s")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function build(): Song[] {
  const byKey = new Map<string, { r: Release; t: Track }[]>();
  for (const r of releases) {
    for (const t of r.tracks) {
      const k = songKey(t.title) || `${r.slug}-${t.n ?? 0}`;
      byKey.set(k, [...(byKey.get(k) ?? []), { r, t }]);
    }
  }

  const taken = new Set<string>();
  const songs: Song[] = [];
  for (const [key, list] of byKey) {
    list.sort((a, b) => a.r.date.localeCompare(b.r.date));
    const first = list[0];
    // The release it first came out on defines who it belongs to; any copy with a video or preview fills gaps.
    let slug = slugify(key) || slugify(`${first.r.slug}-${first.t.n ?? 1}`) || first.r.slug;
    if (taken.has(slug)) slug = `${slug}-${first.r.slug}`;
    taken.add(slug);

    songs.push({
      slug,
      title: first.t.title,
      artists: first.t.artists,
      credit: first.r.credit,
      feature: first.r.kind === "feature",
      date: first.r.date,
      datePrecision: first.r.datePrecision,
      verified: first.r.verified,
      artwork: list.find((x) => x.r.artwork)?.r.artwork ?? null,
      durationMs: list.find((x) => x.t.durationMs)?.t.durationMs ?? null,
      preview: list.find((x) => x.t.preview)?.t.preview ?? null,
      youtube: list.find((x) => x.t.youtube)?.t.youtube ?? list.find((x) => x.r.tracks.length === 1 && x.r.youtube)?.r.youtube ?? null,
      appleTrackId: list.find((x) => x.t.appleTrackId)?.t.appleTrackId ?? null,
      spotifyAlbumId: list.find((x) => x.r.spotifyAlbumId && x.r.tracks.length === 1)?.r.spotifyAlbumId ?? null,
      appearances: list.map(({ r, t }) => ({
        release: r.slug,
        releaseTitle: r.title,
        kind: r.kind,
        date: r.date,
        n: t.n,
        artwork: r.artwork,
        isAlbum: ALBUM_KINDS.has(r.kind),
      })),
    });
  }
  return songs.sort((a, b) => a.date.localeCompare(b.date) || (a.appearances[0].n ?? 0) - (b.appearances[0].n ?? 0));
}

export const songs = build();
export const songBySlug = new Map(songs.map((s) => [s.slug, s]));

/** Which song a given track of a release belongs to - used to link tracklists to song pages. */
export function songFor(track: Pick<Track, "title">, release: Pick<Release, "slug" | "tracks">) {
  const k = songKey(track.title);
  return songs.find((s) => songKey(s.title) === k && s.appearances.some((a) => a.release === release.slug)) ?? null;
}

export type AlbumStyle = { tone: { bg: string; ink: string }; hook: string; romanized?: string };

const SOLO_TONE: Record<string, AlbumStyle["tone"]> = {
  encore: { bg: "#170605", ink: "#ff3b1f" },
  calm: { bg: "#03121a", ink: "#3ddcff" },
};

/** Every body of work - duo projects plus solo projects - oldest first, each with its colour and hook. */
export const albums: (Release & AlbumStyle)[] = releases
  .filter((r) => ALBUM_KINDS.has(r.kind))
  .map((r) => {
    const era = eras.find((e) => e.slug === r.slug);
    if (era) return { ...r, tone: era.tone, hook: era.hook, romanized: era.romanized };
    return { ...r, tone: SOLO_TONE[r.credit] ?? { bg: "#0b0a0e", ink: "#f4f1ea" }, hook: r.note ?? "" };
  });

export const albumBySlug = new Map(albums.map((a) => [a.slug, a]));

export function totalDuration(tracks: Pick<Track, "durationMs">[]) {
  const ms = tracks.reduce((s, t) => s + (t.durationMs ?? 0), 0);
  const min = Math.round(ms / 60000);
  return min ? `${min} MIN` : "";
}

export function fmtDuration(ms: number | null | undefined) {
  if (!ms) return "";
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
