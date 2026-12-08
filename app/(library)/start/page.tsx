import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlayAllButton, PreviewButton, type PreviewTrack } from "@/components/audio/Player";
import { startChapters } from "@/content/start";
import type { Song } from "@/content/music";

export const metadata: Metadata = {
  title: "Where to start",
  description: "New to seedhe maut? Five songs from every era, oldest first, with previews you can play straight through.",
};

const toTrack = (s: Song): PreviewTrack | null =>
  s.preview ? { src: s.preview, title: s.title, artists: s.artists, artwork: s.artwork, href: `/music/${s.slug}` } : null;

export default function StartPage() {
  const all = startChapters.flatMap((c) => c.songs);
  const queue = all.map(toTrack).filter((t): t is PreviewTrack => !!t);
  const minutes = Math.round((queue.length * 30) / 60);

  return (
    <div className="pb-10">
      <header className="px-4 pt-10 pb-12 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">NEW HERE?</p>
        <h1 className="font-display mt-3 text-[18vw] leading-[0.82] uppercase sm:text-[10vw]">
          Start <span className="text-[var(--accent)]">here.</span>
        </h1>
        <p className="mt-5 max-w-xl text-[var(--fg)]/70">
          {all.length} songs in {startChapters.length} chapters, from the 2017 come-up to right now. Press play and the previews run
          straight through, about {minutes} minutes in all. Like one? Tap it for the full song.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <PlayAllButton queue={queue} />
          <nav aria-label="Chapters" className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
            {startChapters.map((c, i) => (
              <a key={c.id} href={`#${c.id}`} className="hover:text-[var(--fg)]">
                {String(i + 1).padStart(2, "0")} {c.title.toUpperCase()}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <ol>
        {startChapters.map((c, i) => {
          const chapterQueue = c.songs.map(toTrack).filter((t): t is PreviewTrack => !!t);
          return (
            <li
              key={c.id}
              id={c.id}
              className="scroll-mt-14 border-t border-white/10 px-4 py-10 sm:px-8"
              style={{ background: `linear-gradient(180deg, ${c.tone.bg} 0%, transparent 100%)` }}
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-xl">
                  <p className="font-mono text-[10px] tracking-[0.35em]" style={{ color: c.tone.ink }}>
                    {String(i + 1).padStart(2, "0")} · {c.years}
                  </p>
                  <h2 className="font-display mt-2 text-5xl leading-[0.9] uppercase sm:text-6xl">{c.title}</h2>
                  <p className="mt-3 text-[var(--fg)]/70">{c.line}</p>
                </div>
                <PlayAllButton queue={chapterQueue} tone={c.tone.ink} />
              </div>

              <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
                {/* One cover per chapter: the record it leans on most. */}
                <div className="relative hidden aspect-square w-full max-w-[300px] overflow-hidden bg-white/5 md:block">
                  {c.cover && <Image src={c.cover} alt="" fill sizes="(min-width: 768px) 30vw, 0px" className="object-cover" />}
                </div>
                <ol className="min-w-0 border-t border-white/10">
                  {c.songs.map((s, n) => {
                    const album = s.appearances.find((a) => a.isAlbum) ?? s.appearances[0];
                    return (
                      <li key={s.slug} className="group flex items-center gap-4 border-b border-white/10 py-3">
                        <span className="w-6 shrink-0 font-mono text-[11px] text-[var(--muted)] tabular-nums">{String(n + 1).padStart(2, "0")}</span>
                        <PreviewButton track={toTrack(s)} queue={queue} tone={c.tone.ink} />
                        <Link href={`/music/${s.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                          <span className="relative h-11 w-11 shrink-0 overflow-hidden bg-white/5 md:hidden">
                            {s.artwork && <Image src={s.artwork} alt="" fill sizes="44px" className="object-cover" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="font-display block truncate text-2xl leading-tight uppercase transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                              {s.title.replace(/\s*\(feat\..*?\)/i, "")}
                            </span>
                            <span className="block truncate font-mono text-[10px] tracking-[0.15em] text-[var(--muted)]">
                              {album.releaseTitle.toUpperCase()} · {s.date.slice(0, 4)}
                            </span>
                          </span>
                        </Link>
                        <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] transition-colors group-hover:text-[var(--fg)] sm:block">
                          FULL SONG →
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="px-4 pt-6 text-sm text-[var(--muted)] sm:px-8">
        Done? Go deeper in{" "}
        <Link href="/albums" className="text-[var(--fg)] underline underline-offset-4">
          the albums
        </Link>
        ,{" "}
        <Link href="/universe" className="text-[var(--fg)] underline underline-offset-4">
          the map
        </Link>{" "}
        or{" "}
        <Link href="/music" className="text-[var(--fg)] underline underline-offset-4">
          every song
        </Link>
        .
      </p>
    </div>
  );
}
