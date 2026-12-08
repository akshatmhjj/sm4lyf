"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { type PreviewTrack } from "@/components/audio/Player";
import { Chip } from "@/components/ui/Chip";
import { ReleaseCrates } from "./ReleaseCrates";
import { TYPES, WHO, matches, whoOf, type TypeId, type Who } from "@/lib/universe";
import type { Release } from "@/content/catalog";

export type LibSong = {
  slug: string;
  title: string;
  artists: string;
  credit: Release["credit"];
  feature: boolean;
  date: string;
  dateLabel: string;
  artwork: string | null;
  duration: string;
  preview: string | null;
  /** Where it lives: the album it's on if any, else the release it came out on. */
  home: { title: string; href: string };
  appearances: number;
};

type Sort = "new" | "old" | "az";
const KEY = "sm-music-filters-v2";

/** Every song, grouped by release, searchable and filterable by artist, type and year. */
export function MusicLibrary({ songs }: { songs: LibSong[] }) {
  const [query, setQuery] = useState("");
  const [who, setWho] = useState<Who[]>(WHO.map((w) => w.id));
  const [types, setTypes] = useState<TypeId[]>(TYPES.map((t) => t.id));
  const [year, setYear] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("new");
  const restored = useRef(false);

  // Keep filters for the visit (same idea as the map), so going into a song and back keeps your view.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const s = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<{
          who: Who[];
          types: TypeId[];
          year: string | null;
          sort: Sort;
          query: string;
        }> | null;
        if (s?.who?.length) setWho(s.who.filter((w) => WHO.some((x) => x.id === w)));
        if (s?.types?.length) setTypes(s.types.filter((x) => TYPES.some((y) => y.id === x)));
        if (s?.year !== undefined) setYear(s.year);
        if (s?.sort) setSort(s.sort);
        if (s?.query) setQuery(s.query);
      } catch {
        // Keep defaults.
      }
      restored.current = true;
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!restored.current) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ who, types, year, sort, query }));
    } catch {
      // Ignore.
    }
  }, [who, types, year, sort, query]);

  const base = useMemo(
    () => songs.filter((s) => who.includes(whoOf(s)) && types.includes(s.feature ? "features" : "own")),
    [songs, who, types],
  );
  const years = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of base) m.set(s.date.slice(0, 4), (m.get(s.date.slice(0, 4)) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [base]);

  const list = useMemo(() => {
    const out = base.filter(
      (s) =>
        (!year || s.date.startsWith(year)) &&
        matches(
          {
            title: s.title,
            artists: s.artists,
            project: s.home.title,
            tracks: [],
          },
          query,
        ),
    );
    if (sort === "az") out.sort((a, b) => a.title.localeCompare(b.title));
    else out.sort((a, b) => (sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
    return out;
  }, [base, year, query, sort]);

  const queue = useMemo<PreviewTrack[]>(
    () =>
      list
        .filter((s) => s.preview)
        .map((s) => ({
          src: s.preview!,
          title: s.title,
          artists: s.artists,
          artwork: s.artwork,
          href: `/music/${s.slug}`,
        })),
    [list],
  );
  const byYear = sort !== "az";

  const toggle = <T extends string>(arr: T[], id: T, order: readonly T[]) =>
    arr.includes(id) ? (arr.length > 1 ? arr.filter((x) => x !== id) : arr) : order.filter((x) => x === id || arr.includes(x));

  return (
    <div>
      <div className="sticky top-[56px] z-40 -mx-4 border-b border-white/10 bg-[var(--bg)]/85 px-4 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <label htmlFor="m-search" className="sr-only">
            Search songs
          </label>
          <input
            id="m-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a song, artist or album…"
            autoComplete="off"
            className="h-9 w-full border border-white/15 bg-white/[0.03] px-3 font-mono text-xs placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none lg:w-72"
          />
          <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-1 sm:flex" role="group" aria-label="Filter by artist">
            {WHO.map((w) => (
              <Chip
                key={w.id}
                on={who.includes(w.id)}
                color={w.color}
                label={w.short}
                count={songs.filter((s) => whoOf(s) === w.id && types.includes(s.feature ? "features" : "own")).length}
                onClick={() =>
                  setWho((v) =>
                    toggle(
                      v,
                      w.id,
                      WHO.map((x) => x.id),
                    ),
                  )
                }
                title={`${w.label}: their own songs and the features they did without the others`}
              />
            ))}
          </div>
          <div className="flex gap-1">
            <div className="grid flex-1 grid-cols-2 gap-1 sm:flex" role="group" aria-label="Filter by type">
              {TYPES.map((t) => (
                <Chip
                  key={t.id}
                  on={types.includes(t.id)}
                  color="#c9a7ff"
                  label={t.id === "own" ? "SONGS" : "FEATURES"}
                  title={t.id === "own" ? "Their own songs" : "Features on other artists' tracks"}
                  count={songs.filter((s) => who.includes(whoOf(s)) && s.feature === (t.id === "features")).length}
                  onClick={() =>
                    setTypes((v) =>
                      toggle(
                        v,
                        t.id,
                        TYPES.map((x) => x.id),
                      ),
                    )
                  }
                />
              ))}
            </div>
            <label htmlFor="m-sort" className="sr-only">
              Sort
            </label>
            <select
              id="m-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 cursor-pointer border border-white/15 bg-[var(--bg)] px-2 font-mono text-[10px] tracking-[0.15em] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="new">NEWEST</option>
              <option value="old">OLDEST</option>
              <option value="az">A–Z</option>
            </select>
          </div>
        </div>
        <div className="no-scrollbar mt-2 flex gap-1 overflow-x-auto" role="group" aria-label="Filter by year">
          <YearChip on={!year} label="ALL" count={base.length} onClick={() => setYear(null)} />
          {years.map(([y, n]) => (
            <YearChip key={y} on={year === y} label={y} count={n} onClick={() => setYear(year === y ? null : y)} />
          ))}
        </div>
      </div>

      <p className="mt-6 font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]" aria-live="polite">
        {list.length} {list.length === 1 ? "SONG" : "SONGS"}
      </p>

      {list.length === 0 ? (
        <div className="mt-10 border border-dashed border-white/15 p-10 text-center">
          <p className="font-display text-3xl uppercase">Nothing here</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Try another search, or switch a filter back on.</p>
        </div>
      ) : (
        <ReleaseCrates list={list} byYear={byYear} queue={queue} />
      )}
    </div>
  );
}

function YearChip({ on, label, count, onClick }: { on: boolean; label: string; count: number; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex h-8 shrink-0 cursor-pointer items-center gap-1.5 px-3 font-mono text-[10px] tracking-[0.15em] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
        on ? "bg-[var(--fg)] text-[var(--bg)]" : "text-[var(--fg)]/70 hover:bg-white/5"
      }`}
    >
      {label}
      <span className={on ? "opacity-60" : "text-[var(--muted)]"}>{count}</span>
    </button>
  );
}
