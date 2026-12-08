import type { Metadata } from "next";
import { Universe } from "@/components/universe/Universe";
import type { UNode } from "@/components/universe/types";
import { catalog, formatDate, releases } from "@/content/catalog";
import { songFor, songs } from "@/content/music";

export const metadata: Metadata = {
  title: "The Universe - seedhe maut",
  description:
    "Every seedhe maut release on one map: duo albums and singles, Encore ABJ and Calm solo work, and every feature - with official embeds and previews.",
};

export default function UniversePage() {
  const nodes: UNode[] = releases.map((r) => ({
    slug: r.slug,
    title: r.title,
    kind: r.kind,
    credit: r.credit,
    artists: r.artists,
    date: r.date,
    dateLabel: formatDate(r),
    datePrecision: r.datePrecision,
    verified: r.verified,
    artwork: r.artwork,
    trackCount: r.tracks.length || r.trackCount || 1,
    spotifyAlbumId: r.spotifyAlbumId,
    appleId: r.appleId,
    youtube: r.youtube,
    project: r.project,
    label: r.label,
    note: r.note,
    sources: r.sources,
    tracks: r.tracks.map((t) => ({
      n: t.n,
      title: t.title,
      artists: t.artists,
      durationMs: t.durationMs ?? null,
      preview: t.preview ?? null,
      youtube: t.youtube ?? null,
      song: songFor(t, r)?.slug ?? null,
    })),
  }));

  return (
    <main id="main">
      <Universe nodes={nodes} songs={songs.length} asOf={catalog.generatedAt.slice(0, 10)} />
    </main>
  );
}
