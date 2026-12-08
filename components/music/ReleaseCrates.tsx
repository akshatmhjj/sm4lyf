"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { PreviewButton, usePlayer, type PreviewTrack } from "@/components/audio/Player";
import { CREDIT_COLOR } from "@/lib/universe";
import type { LibSong } from "./MusicLibrary";

type Crate = {
  key: string;
  title: string;
  href: string;
  artwork: string | null;
  date: string;
  dateLabel: string;
  color: string;
  songs: LibSong[];
};

const asTrack = (s: LibSong): PreviewTrack | null =>
  s.preview
    ? {
        src: s.preview,
        title: s.title,
        artists: s.artists,
        artwork: s.artwork,
        href: `/music/${s.slug}`,
      }
    : null;

/**
 * The "crates" view: songs gathered under the release they live on, one card per release.
 * The card's cover plays the whole release's previews; its blurred art tints the tracklist.
 */
export function ReleaseCrates({ list, byYear, queue }: { list: LibSong[]; byYear: boolean; queue: PreviewTrack[] }) {
  const crates = useMemo(() => {
    const m = new Map<string, Crate>();
    for (const s of list) {
      const key = s.home.href;
      let c = m.get(key);
      if (!c) {
        c = {
          key,
          title: s.home.title,
          href: s.home.href,
          artwork: s.artwork,
          date: s.date,
          dateLabel: s.dateLabel,
          color: CREDIT_COLOR[s.credit],
          songs: [],
        };
        m.set(key, c);
      }
      c.songs.push(s);
    }
    return [...m.values()];
  }, [list]);

  // Year sections when sorted by date; one flat run for A–Z.
  const sections = useMemo(() => {
    if (!byYear) return [{ year: null as string | null, crates }];
    const out: { year: string | null; crates: Crate[] }[] = [];
    for (const c of crates) {
      const y = c.date.slice(0, 4);
      if (out.at(-1)?.year !== y) out.push({ year: y, crates: [] });
      out.at(-1)!.crates.push(c);
    }
    return out;
  }, [crates, byYear]);

  return (
    <div className="mt-2">
      {sections.map((sec) => (
        <section key={sec.year ?? "all"} aria-label={sec.year ?? "All releases"}>
          {sec.year && (
            <div className="mt-10 mb-4 flex items-end gap-4">
              <h2 className="font-display text-6xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.35)] sm:text-8xl">
                {sec.year}
              </h2>
              <span className="mb-2 font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">
                {sec.crates.length} {sec.crates.length === 1 ? "RELEASE" : "RELEASES"} ·{" "}
                {sec.crates.reduce((n, c) => n + c.songs.length, 0)} SONGS
              </span>
            </div>
          )}
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-3 *:min-w-0">
            {sec.crates.map((c) => (
              <CrateCard key={c.key} crate={c} queue={queue} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function CrateCard({ crate: c, queue }: { crate: Crate; queue: PreviewTrack[] }) {
  const { current } = usePlayer();
  const own = useMemo(() => c.songs.map(asTrack).filter((t): t is PreviewTrack => !!t), [c.songs]);
  const live = !!current && own.some((t) => t.src === current.src);
  const single = c.songs.length === 1;
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <article
      className="group/crate relative isolate overflow-hidden border border-white/10 bg-white/[0.02] transition-[border-color,box-shadow] duration-300 hover:border-white/25"
      style={live ? { borderColor: c.color, boxShadow: `0 0 40px -12px ${c.color}` } : undefined}
    >
      {/* Blurred art behind the whole card gives each release its own colour. */}
      {c.artwork && (
        <Image
          src={c.artwork}
          alt=""
          fill
          sizes="10vw"
          aria-hidden
          className="-z-10 scale-150 object-cover opacity-[0.16] blur-3xl saturate-150"
        />
      )}

      <div className="flex gap-4 p-4">
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden bg-white/5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] sm:w-32">
          {c.artwork && (
            <Image
              src={c.artwork}
              alt={`${c.title} cover`}
              fill
              sizes="128px"
              className="object-cover transition-transform duration-500 group-hover/crate:scale-[1.06]"
            />
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover/crate:bg-black/40 group-hover/crate:opacity-100 [@media(hover:none)]:opacity-100 has-[:focus-visible]:opacity-100 [&:has([aria-pressed=true])]:bg-black/40 [&:has([aria-pressed=true])]:opacity-100">
            <PreviewButton
              track={own[0] ?? null}
              queue={own.length > 1 ? own : queue}
              size="md"
              tone={c.color}
              className="bg-black/50 backdrop-blur"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div>
            <p className="font-mono text-[9px] tracking-[0.25em] text-[var(--muted)]">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: c.color }} aria-hidden />
              {c.dateLabel.toUpperCase()}
            </p>
            <Link
              href={single ? `/music/${c.songs[0].slug}` : c.href}
              className="font-display mt-1.5 line-clamp-2 block text-2xl leading-[0.95] uppercase transition-colors hover:text-[var(--accent)]"
            >
              {c.title}
            </Link>
            <p className="mt-1 truncate text-xs text-[var(--muted)]">{c.songs[0].artists}</p>
          </div>
          {single ? (
            <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[var(--fg)]/60">1 SONG</p>
          ) : (
            <div className="mt-3 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em]">
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={listId}
                className="flex cursor-pointer items-center gap-1.5 border border-white/15 px-2 py-1 text-[var(--fg)]/80 transition-colors hover:border-white/40 hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                style={open ? { borderColor: c.color, color: c.color } : undefined}
              >
                {c.songs.length} SONGS
                <span aria-hidden className={`inline-block transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
                  ▾
                </span>
              </button>
              <Link href={c.href} className="text-[var(--fg)]/60 hover:text-[var(--accent)]">
                OPEN →
              </Link>
            </div>
          )}
        </div>
      </div>

      {!single && (
        <div
          id={listId}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="min-h-0 overflow-hidden">
            <ol className="border-t border-white/[0.07] px-2 py-1.5">
              {c.songs.map((s, i) => {
                const t = asTrack(s);
                const on = !!t && current?.src === t.src;
                return (
                  <li
                    key={s.slug}
                    className="group/row relative flex items-center gap-2.5 px-2 py-1.5 transition-colors hover:bg-white/[0.04]"
                  >
                    <span
                      className="w-5 shrink-0 text-right font-mono text-[10px] text-[var(--muted)] tabular-nums group-hover/row:hidden [@media(hover:none)]:hidden"
                      aria-hidden
                    >
                      {on ? <span style={{ color: c.color }}>♪</span> : String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative z-10 hidden w-5 shrink-0 group-hover/row:block [@media(hover:none)]:block">
                      {t && <PreviewButton track={t} queue={own} size="sm" tone={c.color} className="-ml-1.5 h-6 w-6 text-[8px]" />}
                    </span>
                    <Link
                      href={`/music/${s.slug}`}
                      className="min-w-0 flex-1 truncate text-sm after:absolute after:inset-0 group-hover/row:text-[var(--accent)]"
                      style={on ? { color: c.color } : undefined}
                    >
                      {s.title}
                    </Link>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--muted)] tabular-nums">{s.duration}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </article>
  );
}
