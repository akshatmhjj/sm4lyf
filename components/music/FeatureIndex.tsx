"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PlayAllButton, PreviewButton, type PreviewTrack } from "@/components/audio/Player";
import { Chip } from "@/components/ui/Chip";
import type { FeatureSong, Host } from "@/content/features";

const WHO = [
  { id: "duo", label: "SEEDHE MAUT", color: "#f4f1ea" },
  { id: "encore", label: "ENCORE", color: "#ff3b1f" },
  { id: "calm", label: "CALM", color: "#3ddcff" },
] as const;
type Who = (typeof WHO)[number]["id"];

const whoOf = (f: FeatureSong): Who => (f.credit === "encore" || f.credit === "calm" ? f.credit : "duo");
const colorOf = (f: FeatureSong) => WHO.find((w) => w.id === whoOf(f))!.color;
const anchor = (name: string) => `host-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const toTrack = (f: FeatureSong): PreviewTrack | null =>
  f.preview ? { src: f.preview, title: f.title, artists: f.artists, artwork: f.artwork, href: `/music/${f.slug}` } : null;

/** The features index: filter by who's on it, find the artist, play the verse. */
export function FeatureIndex({ hosts }: { hosts: Host[] }) {
  const [on, setOn] = useState<Set<Who>>(new Set(WHO.map((w) => w.id)));
  const [q, setQ] = useState("");

  const all = useMemo(() => hosts.flatMap((h) => h.songs), [hosts]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return hosts
      .map((h) => ({
        ...h,
        songs: h.songs.filter(
          (s) => on.has(whoOf(s)) && (!needle || `${h.name} ${s.title} ${s.artists}`.toLowerCase().includes(needle)),
        ),
      }))
      .filter((h) => h.songs.length);
  }, [hosts, on, q]);
  const queue = useMemo(() => shown.flatMap((h) => h.songs).map(toTrack).filter((t): t is PreviewTrack => !!t), [shown]);
  const regulars = hosts.filter((h) => h.songs.length > 1);

  const toggle = (id: Who) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(id) && next.size > 1) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <>
      {/* The regulars: who they keep coming back to. */}
      <section className="px-4 sm:px-8" aria-labelledby="regulars-title">
        <p id="regulars-title" className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">
          ON SPEED DIAL
        </p>
        <ul className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1">
          {regulars.map((h) => (
            <li key={h.name}>
              <a
                href={`#${anchor(h.name)}`}
                className="font-display text-3xl text-transparent uppercase transition-colors [-webkit-text-stroke:1px_rgba(244,241,234,0.6)] hover:text-[var(--fg)] sm:text-5xl"
              >
                {h.name}
              </a>
              <sup className="ml-1 font-mono text-[10px] text-[var(--accent)]">×{h.songs.length}</sup>
            </li>
          ))}
        </ul>
      </section>

      {/* Filters */}
      <div className="sticky top-[57px] z-30 mt-10 border-y border-white/10 bg-[var(--bg)]/85 px-4 py-3 backdrop-blur-xl sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {WHO.map((w) => (
            <Chip
              key={w.id}
              on={on.has(w.id)}
              color={w.color}
              label={w.label}
              count={all.filter((s) => whoOf(s) === w.id).length}
              onClick={() => toggle(w.id)}
            />
          ))}
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search artist or song"
            aria-label="Search features by artist or song"
            className="h-9 min-w-0 flex-1 basis-40 border border-white/12 bg-transparent px-3 font-mono text-xs placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 px-4 pt-6 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
          {queue.length ? `${shown.reduce((n, h) => n + h.songs.length, 0)} SONGS · ${shown.length} ARTISTS` : "NOTHING MATCHES"}
        </p>
        <PlayAllButton queue={queue} />
      </div>

      {/* One row per artist */}
      <ol className="mt-6 border-t border-white/10">
        {shown.map((h) => (
          <li
            key={h.name}
            id={anchor(h.name)}
            className="grid scroll-mt-32 grid-cols-[minmax(0,1fr)] gap-3 border-b border-white/10 px-4 py-6 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
          >
            <h2 className="font-display text-3xl leading-none uppercase sm:text-4xl">
              {h.name}
              {h.songs.length > 1 && <span className="ml-2 align-top font-mono text-[10px] text-[var(--accent)]">×{h.songs.length}</span>}
            </h2>
            <ul className="min-w-0 space-y-2">
              {h.songs.map((s) => (
                <li key={s.slug} className="group flex items-center gap-3">
                  <PreviewButton track={toTrack(s)} queue={queue} size="sm" tone={colorOf(s)} />
                  {!s.preview && <span className="h-8 w-8 shrink-0" aria-hidden />}
                  <Link href={`/music/${s.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="relative h-10 w-10 shrink-0 overflow-hidden bg-white/5">
                      {s.artwork && <Image src={s.artwork} alt="" fill sizes="40px" className="object-cover" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate group-hover:text-[var(--accent)]">{s.title}</span>
                      <span className="block truncate text-xs text-[var(--muted)]">{s.artists}</span>
                    </span>
                  </Link>
                  <span className="hidden h-2 w-2 shrink-0 rounded-full sm:block" style={{ background: colorOf(s) }} title={WHO.find((w) => w.id === whoOf(s))!.label} />
                  <span className="w-10 shrink-0 text-right font-mono text-[10px] text-[var(--muted)] tabular-nums">{s.year}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}
