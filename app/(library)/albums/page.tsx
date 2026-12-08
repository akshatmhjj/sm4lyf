import type { Metadata } from "next";
import { AlbumWall, type WallAlbum } from "@/components/music/AlbumWall";
import { formatDate } from "@/content/catalog";
import { albums, totalDuration } from "@/content/music";
import { CREDIT_LABEL, KIND_LABEL } from "@/lib/universe";

export const metadata: Metadata = {
  title: "Albums - seedhe maut",
  description: "Every seedhe maut album, mixtape and EP, plus Encore ABJ and Calm's solo projects - tracklists, previews and official embeds.",
};

export default function AlbumsPage() {
  // Duo records first (oldest → newest), then the solo projects.
  const ordered = [...albums.filter((a) => a.credit === "duo"), ...albums.filter((a) => a.credit !== "duo")];
  const wall: WallAlbum[] = ordered.map((a) => ({
    slug: a.slug,
    title: a.title,
    romanized: a.romanized,
    hook: a.hook,
    kind: KIND_LABEL[a.kind],
    year: a.date.slice(0, 4),
    date: formatDate(a),
    artwork: a.artwork,
    tone: a.tone,
    tracks: a.tracks.length,
    length: totalDuration(a.tracks),
    by: CREDIT_LABEL[a.credit],
    solo: a.credit !== "duo",
  }));

  return (
    <div className="pb-10">
      <header className="px-4 pt-10 pb-10 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">THE BODY OF WORK</p>
        <h1 className="font-display mt-3 text-[22vw] leading-[0.8] uppercase sm:text-[11vw]">
          Albums<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-4 max-w-xl text-[var(--fg)]/70">
          {albums.length} records, from 2 Ka Pahada to today. Scroll to pull each one out of its sleeve - or jump straight to it below.
        </p>
      </header>
      <AlbumWall albums={wall} />
    </div>
  );
}
