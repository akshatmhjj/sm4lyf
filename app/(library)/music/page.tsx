import type { Metadata } from "next";
import { MusicLibrary } from "@/components/music/MusicLibrary";
import { songs } from "@/content/music";
import { toLibSong } from "@/lib/libSongs";

export const metadata: Metadata = {
  title: "Every song - seedhe maut",
  description: "Every seedhe maut song, every Encore ABJ and Calm solo track and every feature - searchable, with 30-second previews.",
};

export default function MusicPage() {
  const list = songs.map(toLibSong);
  const years = new Set(songs.map((s) => s.date.slice(0, 4)));

  return (
    <div className="px-4 pt-10 pb-20 sm:px-8">
      <header>
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">THE LIBRARY</p>
        <h1 className="font-display mt-3 text-[20vw] leading-[0.8] uppercase sm:text-[10vw]">Every song</h1>
        <p className="mt-4 mb-8 max-w-xl text-[var(--fg)]/70">
          {songs.length} songs across {years.size} years - together, solo, and on other people&apos;s tracks. Hit ▶ for a 30-second
          preview; it keeps playing while you browse.
        </p>
      </header>
      <MusicLibrary songs={list} />
    </div>
  );
}
