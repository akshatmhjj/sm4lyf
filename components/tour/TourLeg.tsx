"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { CITIES, formatShowDate, type Leg } from "@/content/tour";

/** Equirectangular windows: the whole tour, or just India. */
const VIEWS = {
  world: {
    w: 1000,
    lng: [-130, 160],
    lat: [62, -45],
    grid: 15,
    font: 13,
    regions: [
      { name: "North America", lat: 22, lng: -98 },
      { name: "Europe", lat: 36, lng: 6 },
      { name: "Asia-Pacific", lat: -12, lng: 118 },
    ],
  },
  india: { w: 560, lng: [68, 92], lat: [34, 8], grid: 4, font: 12, regions: [] },
} as const;

/** Where it all started. */
const HOME = { name: "Delhi", lat: 28.61, lng: 77.21 };

function projector(view: (typeof VIEWS)[keyof typeof VIEWS]) {
  const [l0, l1] = view.lng;
  const [t0, t1] = view.lat;
  const h = (view.w * (t0 - t1)) / (l1 - l0);
  return {
    h,
    at: (lat: number, lng: number) => [((lng - l0) / (l1 - l0)) * view.w, ((t0 - lat) / (t0 - t1)) * h] as const,
  };
}

/** Today's date, read on the client only, so a statically built page still knows what's past. */
const noop = () => () => {};
function useToday() {
  return useSyncExternalStore(
    noop,
    () => new Date().toISOString().slice(0, 10),
    () => null,
  );
}

export function TourLeg({ leg, tone }: { leg: Leg; tone: string }) {
  const today = useToday();
  const [active, setActive] = useState<string | null>(null);
  const view = VIEWS[leg.map];
  const { h, at } = useMemo(() => projector(view), [view]);

  const stops = useMemo(() => {
    const seen = new Map<string, { key: string; x: number; y: number; dates: string[] }>();
    for (const s of leg.shows) {
      const c = CITIES[s.city];
      const [x, y] = at(c.lat, c.lng);
      const prev = seen.get(s.city);
      if (prev) prev.dates.push(s.date);
      else seen.set(s.city, { key: s.city, x, y, dates: [s.date] });
    }
    return [...seen.values()];
  }, [leg, at]);

  // The route, show by show: a gentle arc between each stop and the next.
  const route = useMemo(() => {
    const pts = leg.shows.map((s) => at(CITIES[s.city].lat, CITIES[s.city].lng));
    if (pts.length < 2) return "";
    return pts
      .slice(1)
      .map(([x, y], i) => {
        const [px, py] = pts[i];
        const mx = (px + x) / 2;
        const my = (py + y) / 2 - Math.min(80, Math.hypot(x - px, y - py) * 0.25);
        return `${i === 0 ? `M${px.toFixed(1)},${py.toFixed(1)} ` : ""}Q${mx.toFixed(1)},${my.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [leg, at]);

  const grid = useMemo(() => {
    const lines: string[] = [];
    for (let lng = Math.ceil(view.lng[0] / view.grid) * view.grid; lng <= view.lng[1]; lng += view.grid) {
      const [x] = at(0, lng);
      lines.push(`M${x.toFixed(1)},0V${h.toFixed(1)}`);
    }
    for (let lat = Math.ceil(view.lat[1] / view.grid) * view.grid; lat <= view.lat[0]; lat += view.grid) {
      const [, y] = at(lat, view.lng[0]);
      lines.push(`M0,${y.toFixed(1)}H${view.w}`);
    }
    return lines.join(" ");
  }, [view, at, h]);

  // Always-on city names wherever there is room; the rest show on hover.
  const labelled = useMemo(() => {
    const room = view.font * 6;
    const kept: { x: number; y: number }[] = [];
    const out = new Set<string>();
    for (const st of [...stops].sort((a, b) => b.dates.length - a.dates.length || a.x - b.x)) {
      if (kept.some((k) => Math.abs(k.x - st.x) < room && Math.abs(k.y - st.y) < view.font * 1.6)) continue;
      kept.push(st);
      out.add(st.key);
    }
    return out;
  }, [stops, view]);
  const [hx, hy] = at(HOME.lat, HOME.lng);

  const played = today ? leg.shows.filter((s) => s.date < today).length : null;
  const label = active ? stops.find((s) => s.key === active) : null;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
      <figure className="min-w-0">
        <svg
          viewBox={`0 0 ${view.w} ${h.toFixed(0)}`}
          className="tour-map w-full overflow-visible"
          role="img"
          aria-label={`Map of the ${leg.title}: ${stops.map((s) => CITIES[s.key].name).join(", ")}`}
        >
          <path d={grid} stroke="rgba(244,241,234,0.06)" strokeWidth={1} fill="none" />
          {view.regions.map((r) => {
            const [x, y] = at(r.lat, r.lng);
            return (
              <text key={r.name} x={x} y={y} textAnchor="middle" className="font-display" fontSize={36} fill="none" stroke="rgba(244,241,234,0.12)" strokeWidth={1}>
                {r.name.toUpperCase()}
              </text>
            );
          })}
          <g aria-hidden>
            <path d={`M${hx},${hy - 7} L${hx + 2},${hy - 2} L${hx + 7},${hy} L${hx + 2},${hy + 2} L${hx},${hy + 7} L${hx - 2},${hy + 2} L${hx - 7},${hy} L${hx - 2},${hy - 2}Z`} fill="var(--accent)" />
            {leg.map === "world" && (
              <text x={hx + 10} y={hy + 4} className="font-mono" fontSize={view.font} letterSpacing={2} fill="var(--accent)">
                HOME · DELHI
              </text>
            )}
          </g>
          {route && (
            <path d={route} pathLength={1} className="tour-route" stroke={tone} strokeWidth={leg.map === "world" ? 1.2 : 1.6} fill="none" strokeOpacity={0.7} />
          )}
          {stops.map((s) => {
            const on = s.key === active;
            const upcoming = today ? s.dates.some((d) => d >= today) : false;
            return (
              <g key={s.key} onMouseEnter={() => setActive(s.key)} onMouseLeave={() => setActive(null)}>
                {upcoming && <circle cx={s.x} cy={s.y} r={14} fill={tone} opacity={0.25} className="tour-pulse" />}
                <circle cx={s.x} cy={s.y} r={on ? 7 : 4} fill={on || upcoming ? tone : "#f4f1ea"} stroke="#07060a" strokeWidth={1.5} />
                <circle cx={s.x} cy={s.y} r={14} fill="transparent" />
              </g>
            );
          })}
          {stops
            .filter((st) => labelled.has(st.key) && st.key !== active)
            .map((st) => (
              <text
                key={st.key}
                x={st.x}
                y={st.y - 10}
                textAnchor={st.x > view.w * 0.85 ? "end" : st.x < view.w * 0.15 ? "start" : "middle"}
                className="font-mono"
                fontSize={view.font - 2}
                letterSpacing={1.5}
                fill="rgba(244,241,234,0.55)"
                aria-hidden
              >
                {CITIES[st.key].name.toUpperCase()}
              </text>
            ))}
          {label && (
            <text
              x={label.x}
              y={label.y - 14}
              textAnchor={label.x > view.w * 0.85 ? "end" : label.x < view.w * 0.15 ? "start" : "middle"}
              className="font-mono"
              fontSize={view.font + 3}
              letterSpacing={2}
              fill="#f4f1ea"
              paintOrder="stroke"
              stroke="#07060a"
              strokeWidth={4}
            >
              {CITIES[label.key].name.toUpperCase()}
            </text>
          )}
        </svg>
        <figcaption className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
          {stops.length} {stops.length === 1 ? "CITY" : "CITIES"} · {leg.shows.length} {leg.shows.length === 1 ? "SHOW" : "SHOWS"}
          {played !== null && leg.shows.length > 1 && ` · ${played === leg.shows.length ? "ALL PLAYED" : `${played} PLAYED`}`} · DATES:{" "}
          <a href={leg.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--fg)]">
            {leg.source.label.toUpperCase()} ↗
          </a>
        </figcaption>
      </figure>

      <ol className="min-w-0 columns-1 gap-8 sm:columns-2 lg:columns-1 xl:columns-2">
        {leg.shows.map((s) => {
          const c = CITIES[s.city];
          const past = today ? s.date < today : false;
          return (
            <li
              key={`${s.date}-${s.city}`}
              onMouseEnter={() => setActive(s.city)}
              onMouseLeave={() => setActive(null)}
              className={`flex break-inside-avoid items-baseline gap-3 border-b border-white/10 py-2 transition-opacity ${past ? "opacity-70" : ""}`}
            >
              <time dateTime={s.date} className="w-24 shrink-0 font-mono text-[11px] tracking-[0.1em] text-[var(--muted)] tabular-nums">
                {formatShowDate(s.date).toUpperCase()}
              </time>
              <span className="min-w-0 flex-1">
                <span className="font-display text-xl uppercase" style={active === s.city ? { color: tone } : undefined}>
                  {c.name}
                </span>
                <span className="ml-2 font-mono text-[10px] text-[var(--muted)]">{c.country}</span>
                {(s.venue || s.note) && <span className="block truncate text-xs text-[var(--muted)]">{s.venue ?? s.note}</span>}
              </span>
              {today && !past && (
                <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: tone }}>
                  UPCOMING
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
