import type { LibSong } from "@/components/music/MusicLibrary";
import type { PreviewTrack } from "@/components/audio/Player";
import { formatDate } from "@/content/catalog";
import { fmtDuration, type Song } from "@/content/music";

/** A song shaped for the release-card views: where it lives is its album if it's on one, else its first release. */
export function toLibSong(s: Song): LibSong {
  const album = s.appearances.find((a) => a.isAlbum);
  const home = album ?? s.appearances[0];
  return {
    slug: s.slug,
    title: s.title,
    artists: s.artists,
    credit: s.credit,
    feature: s.feature,
    date: s.date,
    dateLabel: formatDate(s),
    artwork: s.artwork,
    duration: fmtDuration(s.durationMs),
    preview: s.preview,
    home: { title: home.releaseTitle, href: album ? `/albums/${album.release}` : `/universe#${home.release}` },
    appearances: s.appearances.length,
  };
}

export function previewQueue(list: LibSong[]): PreviewTrack[] {
  return list
    .filter((s) => s.preview)
    .map((s) => ({ src: s.preview!, title: s.title, artists: s.artists, artwork: s.artwork, href: `/music/${s.slug}` }));
}
