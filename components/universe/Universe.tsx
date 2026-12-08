"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  END_YEAR,
  LANES,
  RULER_H,
  START_YEAR,
  CREDIT_COLOR,
  KIND_LABEL,
  canvasWidth,
  isProject,
  laneBoxes,
  TYPES,
  WHO,
  laneOf,
  lanesFor,
  lanesHeight,
  passes,
  whoOf,
  type TypeId,
  type Who,
  layout,
  matches,
  xOf,
  xOfYear,
  yearAt,
  type LaneId,
} from "@/lib/universe";
import { ReleasePanel } from "./ReleasePanel";
import { Chip } from "@/components/ui/Chip";
import type { UNode } from "./types";

const FILTER_KEY = "sm-universe-filters";
const MIN_PX = 220;
const MAX_PX = 2600;
const PANEL_W = 440;
const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const laneColor = Object.fromEntries(LANES.map((l) => [l.id, l.color])) as Record<LaneId, string>;

/** The /universe map: every release on a zoomable, draggable timeline, one lane per voice. */
export function Universe({ nodes, songs, asOf }: { nodes: UNode[]; songs: number; asOf: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const pending = useRef<{ year: number; anchor: number } | null>(null);
  const centerLater = useRef<string | null>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  const [px, setPx] = useState(560);
  const [who, setWho] = useState<Who[]>(WHO.map((w) => w.id));
  const [types, setTypes] = useState<TypeId[]>(TYPES.map((t) => t.id));
  const restored = useRef(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [view, setView] = useState({ from: 0, span: 0.2 });
  const [mapH, setMapH] = useState(0);
  const [headH, setHeadH] = useState(0);
  const [listOpen, setListOpen] = useState(false);

  const visible = useMemo(() => lanesFor(who, types), [who, types]);
  const shown = useMemo(() => nodes.filter((n) => passes(n, who, types)), [nodes, who, types]);
  // Lanes stretch or squeeze to fill the map's height (within limits), so nothing hides below the fold.
  const scaleY = mapH ? Math.min(1.25, Math.max(0.62, (mapH - RULER_H - 24) / lanesHeight(visible))) : 1;
  const placed = useMemo(() => layout(shown, px, visible, scaleY), [shown, px, visible, scaleY]);
  const boxes = useMemo(() => laneBoxes(visible, scaleY), [visible, scaleY]);
  const hits = useMemo(() => (query.trim() ? shown.filter((n) => matches(n, query)) : []), [shown, query]);
  const hitSet = useMemo(() => new Set(hits.map((h) => h.slug)), [hits]);
  const ordered = useMemo(() => [...shown].sort((a, b) => a.date.localeCompare(b.date)), [shown]);
  const projects = useMemo(() => nodes.filter((n) => n.credit === "duo" && isProject(n)), [nodes]);

  const width = canvasWidth(px);
  const height = boxes.length ? boxes[boxes.length - 1].top + boxes[boxes.length - 1].height + 24 : RULER_H + 100;
  const total = END_YEAR - START_YEAR;
  const current = selected ? nodes.find((n) => n.slug === selected) ?? null : null;

  /* ---------- viewport tracking (for the minimap) ---------- */
  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setView({
      from: (yearAt(el.scrollLeft, px) - START_YEAR) / total,
      span: el.clientWidth / px / total,
    });
  }, [px, total]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setMapH(el.clientHeight);
      setHeadH(header.current?.offsetHeight ?? 0);
    });
    ro.observe(el);
    if (header.current) ro.observe(header.current);
    return () => ro.disconnect();
  }, []);

  /* ---------- zoom, anchored on a point so it feels like a map ---------- */
  const zoom = useCallback(
    (factor: number, clientX?: number) => {
      const el = scroller.current;
      if (!el) return;
      const next = Math.min(MAX_PX, Math.max(MIN_PX, px * factor));
      if (next === px) return;
      const rect = el.getBoundingClientRect();
      const anchor = clientX === undefined ? el.clientWidth / 2 : clientX - rect.left;
      pending.current = { year: yearAt(el.scrollLeft + anchor, px), anchor };
      setPx(next);
    },
    [px]
  );

  useLayoutEffect(() => {
    const el = scroller.current;
    const p = pending.current;
    if (!el || !p) return;
    el.scrollLeft = xOfYear(p.year, px) - p.anchor;
    pending.current = null;
  }, [px]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        zoom(Math.exp(-e.deltaY * 0.01), e.clientX);
        return;
      }
      const vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
      if (vertical && !e.shiftKey && el.scrollHeight <= el.clientHeight + 1) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoom]);

  /* ---------- selection ---------- */
  const centerOn = useCallback(
    (slug: string, smooth = true) => {
      const el = scroller.current;
      const p = placed.get(slug);
      if (!el || !p) return;
      const panel = window.innerWidth >= 768 ? PANEL_W : 0;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({
        left: p.x - (el.clientWidth - panel) / 2,
        top: Math.max(0, p.y - el.clientHeight / 3),
        behavior: smooth && !reduce ? "smooth" : "auto",
      });
    },
    [placed]
  );

  const select = useCallback(
    (slug: string | null, opts: { center?: boolean } = {}) => {
      setSelected(slug);
      history.replaceState(null, "", slug ? `#${slug}` : location.pathname);
      if (slug && opts.center) centerOn(slug);
      if (!slug) requestAnimationFrame(() => document.getElementById(`node-${selected}`)?.focus({ preventScroll: true }));
    },
    [centerOn, selected]
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!ordered.length) return;
      const i = ordered.findIndex((n) => n.slug === selected);
      const next = ordered[(i + dir + ordered.length) % ordered.length];
      select(next.slug, { center: true });
    },
    [ordered, selected, select]
  );

  // Deep link: /universe#bayaan opens that release. Small screens start zoomed out.
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      if (slug && nodes.some((n) => n.slug === slug)) {
        setSelected(slug);
        centerLater.current = slug;
      }
    };
    const t = setTimeout(() => {
      if (window.innerWidth < 768) setPx(300);
      try {
        const saved = JSON.parse(sessionStorage.getItem(FILTER_KEY) ?? "null") as { who?: Who[]; types?: TypeId[] } | null;
        const okWho = saved?.who?.filter((w) => WHO.some((x) => x.id === w));
        const okTypes = saved?.types?.filter((t) => TYPES.some((x) => x.id === t));
        if (okWho?.length) setWho(okWho);
        if (okTypes?.length) setTypes(okTypes);
      } catch {
        // Storage blocked or bad JSON: keep the defaults.
      }
      restored.current = true;
      fromHash();
    }, 0);
    window.addEventListener("hashchange", fromHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [nodes]);

  // Remember the filters for this visit, so a reload, a shared #link or a trip home keeps them.
  useEffect(() => {
    if (!restored.current) return;
    try {
      sessionStorage.setItem(FILTER_KEY, JSON.stringify({ who, types }));
    } catch {
      // Ignore: filters just won't persist.
    }
  }, [who, types]);

  // Centre a deep-linked release once the layout for the final zoom level exists.
  useEffect(() => {
    const slug = centerLater.current;
    if (!slug || !mapH) return;
    centerLater.current = null;
    requestAnimationFrame(() => centerOn(slug, false));
  }, [centerOn, mapH, selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea");
      if (e.key === "Escape") {
        if (typing && query) {
          setQuery("");
          setListOpen(false);
        }
        else if (selected) select(null);
        return;
      }
      if (typing) return;
      if (e.key === "+" || e.key === "=") zoom(1.3);
      else if (e.key === "-" || e.key === "_") zoom(1 / 1.3);
      else if (selected && e.key === "ArrowRight") step(1);
      else if (selected && e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [query, selected, select, step, zoom]);

  /* ---------- drag to pan (mouse; touch uses native scrolling) ---------- */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setListOpen(false);
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button, a, input")) return;
    const el = e.currentTarget;
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
    el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
    e.currentTarget.scrollTop = d.top - (e.clientY - d.y);
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    e.currentTarget.style.cursor = "";
  };

  const jumpTo = (fraction: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollLeft = xOfYear(START_YEAR + fraction * total, px) - el.clientWidth / 2;
  };

  // Each group keeps at least one option on, so the map is never empty.
  const toggle = <T extends string>(list: T[], id: T, order: readonly T[]) =>
    list.includes(id) ? (list.length > 1 ? list.filter((x) => x !== id) : list) : order.filter((x) => x === id || list.includes(x));
  const toggleWho = (id: Who) => setWho((v) => toggle(v, id, WHO.map((w) => w.id)));
  const toggleType = (id: TypeId) => setTypes((v) => toggle(v, id, TYPES.map((t) => t.id)));
  const featureWho = who.length === WHO.length ? "ON OTHERS' TRACKS" : `${who.map((w) => WHO.find((x) => x.id === w)!.short).join(" · ")} ONLY`;

  const showMonths = px >= 900;
  const showAllLabels = px >= 1500;
  const todayX = xOf(asOf, px);

  return (
    <div className="flex h-svh flex-col" style={{ "--panel-top": `${headH}px` } as React.CSSProperties}>
      {/* ---------- header ---------- */}
      <header ref={header} className="relative z-30 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-white/10 px-4 pt-4 pb-3 sm:px-8">
        <div>
          <nav aria-label="Site" className="flex gap-4 font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">
            <Link href="/" className="transition-colors hover:text-[var(--fg)]">
              ← SEEDHE MAUT
            </Link>
            <Link href="/music" className="transition-colors hover:text-[var(--fg)]">
              MUSIC
            </Link>
            <Link href="/albums" className="transition-colors hover:text-[var(--fg)]">
              ALBUMS
            </Link>
            <Link href="/artists" className="transition-colors hover:text-[var(--fg)]">
              DUO
            </Link>
          </nav>
          <h1 className="font-display text-5xl leading-[0.9] uppercase sm:text-6xl">
            The <span className="text-[var(--accent)]">Universe</span>
          </h1>
          <p className="mt-1 font-mono text-[10px] tracking-[0.25em] text-[var(--muted)]">
            {nodes.length} RELEASES · {songs} SONGS · {START_YEAR} → {asOf.slice(0, 4)}
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 md:w-auto">
          <div className="relative w-full sm:w-64">
            <label htmlFor="u-search" className="sr-only">
              Search songs, releases and artists
            </label>
            <input
              id="u-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setListOpen(true);
              }}
              onFocus={() => setListOpen(true)}
              placeholder="Search a song, album, artist…"
              autoComplete="off"
              className="w-full border border-white/15 bg-white/[0.03] px-3 py-2 font-mono text-xs tracking-wide placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query.trim() && listOpen && (
              <div className="absolute inset-x-0 top-full z-40 mt-1 max-h-72 overflow-y-auto border border-white/10 bg-[#0c0a10]/95 backdrop-blur-xl" data-lenis-prevent>
                <p className="px-3 pt-2 font-mono text-[9px] tracking-[0.25em] text-[var(--muted)]" aria-live="polite">
                  {hits.length} {hits.length === 1 ? "MATCH" : "MATCHES"}
                </p>
                <ul>
                  {hits.slice(0, 30).map((h) => (
                    <li key={h.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          setListOpen(false);
                          select(h.slug, { center: true });
                        }}
                        className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left hover:bg-white/5 focus-visible:bg-white/10 focus-visible:outline-none"
                      >
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: CREDIT_COLOR[h.credit] }} />
                        <span className="min-w-0 flex-1 truncate text-sm">{h.title}</span>
                        <span className="font-mono text-[10px] text-[var(--muted)]">{h.date.slice(0, 4)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Phones: artists on one row, types + zoom on the next. Wider screens: one line. */}
          <div className="flex w-full flex-col gap-1 sm:w-auto sm:flex-row sm:items-center">
            <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-1 sm:flex" role="group" aria-label="Filter by artist">
              {WHO.map((w) => (
                <Chip
                  key={w.id}
                  on={who.includes(w.id)}
                  color={w.color}
                  label={w.short}
                  count={nodes.filter((n) => whoOf(n) === w.id && types.includes(n.kind === "feature" ? "features" : "own")).length}
                  onClick={() => toggleWho(w.id)}
                  title={`${w.label}: their own releases and the features they did without the others`}
                />
              ))}
            </div>
            <span className="mx-1 hidden h-6 w-px shrink-0 bg-white/15 sm:block" aria-hidden />
            <div className="flex gap-1">
              <div className="grid flex-1 grid-cols-2 gap-1 sm:flex" role="group" aria-label="Filter by type">
                {TYPES.map((t) => (
                  <Chip
                    key={t.id}
                    on={types.includes(t.id)}
                    color="#c9a7ff"
                    label={t.short}
                    count={nodes.filter((n) => who.includes(whoOf(n)) && (n.kind === "feature") === (t.id === "features")).length}
                    onClick={() => toggleType(t.id)}
                    title={t.label}
                  />
                ))}
              </div>
              <span className="mx-1 hidden h-6 w-px shrink-0 self-center bg-white/15 sm:block" aria-hidden />
              <div className="flex gap-1" role="group" aria-label="Zoom">
                <ZoomButton label="Zoom out (−)" onClick={() => zoom(1 / 1.4)} disabled={px <= MIN_PX}>
                  −
                </ZoomButton>
                <ZoomButton label="Zoom in (+)" onClick={() => zoom(1.4)} disabled={px >= MAX_PX}>
                  +
                </ZoomButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- the map ---------- */}
      <div
        ref={scroller}
        data-lenis-prevent
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="starfield no-scrollbar relative min-h-0 flex-1 cursor-grab overflow-auto overscroll-contain select-none"
        aria-label="Timeline map of every release"
        role="region"
      >
        <div className="relative" style={{ width, height }}>
          {/* ruler */}
          <div className="sticky top-0 z-20 h-16 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)]/90 to-transparent" style={{ width }} aria-hidden>
            {YEARS.map((y) => (
              <div key={y} className="absolute top-0 h-full" style={{ left: xOfYear(y, px) }}>
                <span className="font-display absolute top-2 left-2 text-3xl leading-none text-[var(--fg)]/85">{y}</span>
                {showMonths && y < END_YEAR && (
                  <span className="font-display absolute top-2 text-xl leading-none text-[var(--fg)]/40" style={{ left: px / 2 + 8 }}>
                    {y}
                  </span>
                )}
                {showMonths &&
                  y < END_YEAR &&
                  MONTHS.map((m, i) => (
                    <span
                      key={i}
                      className="absolute bottom-2 font-mono text-[9px] text-[var(--muted)]"
                      style={{ left: (i / 12) * px + 4 }}
                    >
                      {m}
                    </span>
                  ))}
              </div>
            ))}
          </div>

          {/* year + month grid */}
          {YEARS.map((y) => (
            <div key={y} className="pointer-events-none absolute bottom-0 border-l border-white/[0.08]" style={{ left: xOfYear(y, px), top: RULER_H }} aria-hidden />
          ))}

          {/* duo eras: a faint line through every lane at each project */}
          {projects.map((p) => (
            <div
              key={p.slug}
              className="pointer-events-none absolute bottom-0 border-l border-dashed border-[var(--accent)]/20"
              style={{ left: xOf(p.date, px), top: RULER_H }}
              aria-hidden
            />
          ))}

          {/* today */}
          <div className="pointer-events-none absolute bottom-0 z-10 border-l-2 border-[var(--accent)]" style={{ left: todayX, top: RULER_H - 6 }} aria-hidden>
            <span className="absolute -top-1 left-2 bg-[var(--accent)] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-[var(--bg)]">NOW</span>
          </div>

          {/* lanes */}
          {boxes.map((b) => {
            const lane = LANES.find((l) => l.id === b.id)!;
            return (
              <div key={b.id} className="absolute left-0 border-t border-white/[0.07]" style={{ top: b.top, height: b.height, width }}>
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px" style={{ background: `linear-gradient(90deg, transparent, ${lane.color}33 10%, ${lane.color}33 90%, transparent)` }} />
                <div className="pointer-events-none sticky left-0 z-20 flex h-full w-24 flex-col justify-center bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/70 to-transparent pl-3 sm:w-32 sm:pl-4">
                  <span className="font-display text-base leading-none uppercase sm:text-xl" style={{ color: lane.color }}>
                    {lane.label}
                  </span>
                  <span className="mt-1 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">
                    {b.id === "features" ? featureWho : b.id === "duo" ? "TOGETHER" : "SOLO"}
                  </span>
                </div>
              </div>
            );
          })}

          {/* nodes */}
          {shown.map((n, i) => {
            const p = placed.get(n.slug);
            if (!p) return null;
            const project = isProject(n);
            const ring = n.kind === "feature" ? CREDIT_COLOR[n.credit] : laneColor[p.lane];
            const dim = query.trim() !== "" && !hitSet.has(n.slug);
            const isSel = n.slug === selected;
            const labelled = project || showAllLabels;
            return (
              <button
                key={n.slug}
                id={`node-${n.slug}`}
                type="button"
                onClick={() => select(isSel ? null : n.slug)}
                aria-label={`${n.title}, ${KIND_LABEL[n.kind]}, ${n.dateLabel}`}
                aria-expanded={isSel}
                className="group absolute cursor-pointer outline-none"
                style={{
                  left: p.x - p.size / 2,
                  top: p.y - p.size / 2,
                  width: p.size,
                  height: p.size,
                  zIndex: isSel ? 15 : project ? 12 : 11,
                  opacity: dim ? 0.12 : 1,
                  transition: "opacity 0.3s",
                }}
              >
                <span
                  className={`node-in absolute inset-0 overflow-hidden transition-transform duration-300 group-hover:scale-[1.18] group-focus-visible:scale-[1.18] ${project ? "rounded-md" : "rounded-full"}`}
                  style={{
                    animationDelay: `${Math.min(i * 12, 1400)}ms`,
                    boxShadow: isSel
                      ? `0 0 0 3px var(--bg), 0 0 0 5px var(--accent), 0 0 40px 6px ${ring}66`
                      : `0 0 0 ${project ? 2 : 1.5}px ${ring}, 0 0 ${project ? 28 : 14}px -2px ${ring}55`,
                    background: `color-mix(in srgb, ${ring} 18%, #111)`,
                  }}
                >
                  {n.artwork ? (
                    <Image src={n.artwork} alt="" fill sizes={`${p.size * 2}px`} className="object-cover" draggable={false} />
                  ) : (
                    <span className="font-display absolute inset-0 flex items-center justify-center text-[11px] uppercase" style={{ color: ring }}>
                      {n.title.slice(0, 3)}
                    </span>
                  )}
                </span>
                {labelled ? (
                  <span
                    className={`pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 text-center leading-none whitespace-nowrap ${project ? "font-display text-sm uppercase" : "max-w-28 truncate font-mono text-[9px] tracking-wide text-[var(--fg)]/70"}`}
                  >
                    {n.title}
                    {project && (
                      <span className="mt-1 block font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">{n.date.slice(0, 4)}</span>
                    )}
                  </span>
                ) : (
                  <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 bg-black/85 px-2 py-1 text-left whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="block text-xs">{n.title}</span>
                    <span className="block font-mono text-[9px] tracking-[0.15em] text-[var(--muted)]">
                      {KIND_LABEL[n.kind].toUpperCase()} · {n.dateLabel.toUpperCase()}
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------- minimap + legend ---------- */}
      <footer className="relative z-30 border-t border-white/10 px-4 pt-2 pb-3 sm:px-8">
        <Minimap nodes={shown} view={view} onJump={jumpTo} />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">
          <span className="hidden sm:inline">DRAG TO MOVE · SCROLL TO TRAVEL · CTRL/⌘ + SCROLL OR +/− TO ZOOM · TAP A PLANET</span>
          <span className="sm:hidden">SWIPE TO MOVE · +/− TO ZOOM · TAP A PLANET</span>
          <span className="flex items-center gap-3">
            <Legend shape="rounded-[2px]" text="PROJECT" />
            <Legend shape="rounded-full" text="SINGLE" />
            <Legend shape="rounded-full scale-75" text="FEATURE" />
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {current && (
          <ReleasePanel
            key="panel"
            node={current}
            index={Math.max(0, ordered.findIndex((n) => n.slug === current.slug))}
            total={ordered.length}
            onClose={() => select(null)}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}

function ZoomButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/15 text-lg transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Legend({ shape, text }: { shape: string; text: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`inline-block h-2.5 w-2.5 border border-[var(--fg)]/60 ${shape}`} />
      {text}
    </span>
  );
}

/** Whole timeline at a glance: one tick per release, a box for what's on screen. Click or drag to travel. */
function Minimap({ nodes, view, onJump }: { nodes: UNode[]; view: { from: number; span: number }; onJump: (f: number) => void }) {
  const bar = useRef<HTMLDivElement>(null);
  const span = END_YEAR - START_YEAR;
  const frac = (date: string) => (xOf(date, 100) - xOfYear(START_YEAR, 100)) / (span * 100);
  const at = (clientX: number) => {
    const r = bar.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  };

  return (
    <div
      ref={bar}
      className="relative h-9 cursor-pointer touch-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        onJump(at(e.clientX));
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) onJump(at(e.clientX));
      }}
      role="slider"
      tabIndex={0}
      aria-label="Timeline position"
      aria-valuemin={START_YEAR}
      aria-valuemax={END_YEAR}
      aria-valuenow={Math.round(START_YEAR + (view.from + view.span / 2) * span)}
      onKeyDown={(e) => {
        const center = view.from + view.span / 2;
        if (e.key === "ArrowRight") onJump(Math.min(1, center + 1 / span));
        if (e.key === "ArrowLeft") onJump(Math.max(0, center - 1 / span));
      }}
    >
      {Array.from({ length: span }, (_, i) => (
        <span key={i} className="absolute top-0 bottom-0 border-l border-white/10" style={{ left: `${(i / span) * 100}%` }}>
          <span className="absolute bottom-0 left-1 font-mono text-[8px] text-[var(--muted)]">{String(START_YEAR + i).slice(2)}</span>
        </span>
      ))}
      {nodes.map((n) => (
        <span
          key={n.slug}
          className="absolute top-1 w-px"
          style={{
            left: `${frac(n.date) * 100}%`,
            height: isProject(n) ? 20 : n.kind === "feature" ? 10 : 14,
            background: n.kind === "feature" ? CREDIT_COLOR[n.credit] : laneColor[laneOf(n)],
            opacity: 0.8,
          }}
        />
      ))}
      <span
        className="pointer-events-none absolute inset-y-0 border border-[var(--accent)] bg-[var(--accent)]/10"
        style={{ left: `${Math.max(0, view.from) * 100}%`, width: `${Math.min(1, view.span) * 100}%` }}
      />
    </div>
  );
}
