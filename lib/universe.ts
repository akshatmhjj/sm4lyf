/**
 * Pure helpers for the /universe timeline map: which lane a release lives in,
 * how dates become x positions, and how nodes stack so they don't overlap.
 * No React here, so it can be unit tested.
 */
import type { Release } from "@/content/catalog";

export const LANES = [
  { id: "duo", label: "seedhe maut", short: "DUO", color: "#f4f1ea", height: 230 },
  { id: "encore", label: "Encore ABJ", short: "ENCORE", color: "#ff3b1f", height: 170 },
  { id: "calm", label: "Calm", short: "CALM", color: "#3ddcff", height: 170 },
  { id: "features", label: "Features", short: "FEAT.", color: "#c9a7ff", height: 200 },
] as const;

export type LaneId = (typeof LANES)[number]["id"];

/** Colour of whoever is credited, used for rings on feature nodes. */
export const CREDIT_COLOR: Record<Release["credit"], string> = {
  duo: "#f4f1ea",
  both: "#f4f1ea",
  encore: "#ff3b1f",
  calm: "#3ddcff",
};

export const CREDIT_LABEL: Record<Release["credit"], string> = {
  duo: "seedhe maut",
  both: "Encore ABJ & Calm",
  encore: "Encore ABJ",
  calm: "Calm",
};

export const KIND_LABEL: Record<Release["kind"], string> = {
  album: "Album",
  mixtape: "Mixtape",
  ep: "EP",
  compilation: "Compilation",
  single: "Single",
  feature: "Feature",
  project: "Solo project",
  "pre-duo": "Before the duo",
};

const BIG = new Set<Release["kind"]>(["album", "mixtape", "ep", "compilation", "project"]);

/** Who a release belongs to, for the filters. "both" (Encore and Calm before the duo existed) counts as the duo. */
export const WHO = [
  { id: "duo", label: "seedhe maut", short: "SEEDHE MAUT", color: "#f4f1ea" },
  { id: "encore", label: "Encore ABJ", short: "ENCORE", color: "#ff3b1f" },
  { id: "calm", label: "Calm", short: "CALM", color: "#3ddcff" },
] as const;
export type Who = (typeof WHO)[number]["id"];

export const TYPES = [
  { id: "own", label: "Their releases", short: "RELEASES" },
  { id: "features", label: "Features on others' tracks", short: "FEATURES" },
] as const;
export type TypeId = (typeof TYPES)[number]["id"];

export function whoOf(r: Pick<Release, "credit">): Who {
  return r.credit === "both" ? "duo" : r.credit;
}

export function typeOf(r: Pick<Release, "kind">): TypeId {
  return r.kind === "feature" ? "features" : "own";
}

/**
 * A release is shown when its artist and its type are both switched on. So with
 * only Encore + Features on, you see exactly the songs Encore featured on alone -
 * not the duo's features, not Calm's.
 */
export function passes(r: Pick<Release, "credit" | "kind">, who: readonly Who[], types: readonly TypeId[]) {
  return who.includes(whoOf(r)) && types.includes(typeOf(r));
}

/** Lanes that have something to show for the current filters, top to bottom. */
export function lanesFor(who: readonly Who[], types: readonly TypeId[]): LaneId[] {
  const out: LaneId[] = [];
  if (types.includes("own")) out.push(...LANES.map((l) => l.id).filter((id): id is Who => who.includes(id as Who)));
  if (types.includes("features")) out.push("features");
  return out;
}

export function laneOf(r: Pick<Release, "kind" | "credit">): LaneId {
  if (r.kind === "feature") return "features";
  if (r.credit === "encore") return "encore";
  if (r.credit === "calm") return "calm";
  return "duo";
}

export function isProject(r: Pick<Release, "kind">) {
  return BIG.has(r.kind);
}

/** Node diameter in px: bodies of work are planets, singles moons, features satellites. */
export function sizeOf(r: Pick<Release, "kind">) {
  if (BIG.has(r.kind)) return 92;
  if (r.kind === "feature") return 46;
  return 58;
}

export const START_YEAR = 2016;
export const END_YEAR = 2027; // exclusive
export const PAD_X = 140; // room for lane labels on the left
const YEAR_MS = 365.2425 * 24 * 3600 * 1000;
const START_MS = Date.UTC(START_YEAR, 0, 1);

/** x position (px) of an ISO date for a given zoom (px per year). */
export function xOf(date: string, pxPerYear: number) {
  const t = Date.parse(date + "T00:00:00Z");
  return PAD_X + ((t - START_MS) / YEAR_MS) * pxPerYear;
}

/** Fractional year (e.g. 2019.5) at an x position - used to keep zoom anchored. */
export function yearAt(x: number, pxPerYear: number) {
  return START_YEAR + (x - PAD_X) / pxPerYear;
}

export function xOfYear(year: number, pxPerYear: number) {
  return PAD_X + (year - START_YEAR) * pxPerYear;
}

export function canvasWidth(pxPerYear: number) {
  return PAD_X * 2 + (END_YEAR - START_YEAR) * pxPerYear;
}

export type Placed = { x: number; y: number; size: number; lane: LaneId };
export type LaneBox = { id: LaneId; top: number; height: number };

export const RULER_H = 64;

/** Total natural height of the visible lanes (before scaling to fit the screen). */
export function lanesHeight(visible: readonly LaneId[]) {
  return LANES.filter((l) => visible.includes(l.id)).reduce((sum, l) => sum + l.height, 0);
}

/** Vertical bands for the visible lanes, top to bottom. */
export function laneBoxes(visible: readonly LaneId[], scale = 1): LaneBox[] {
  let top = RULER_H;
  return LANES.filter((l) => visible.includes(l.id)).map((l) => {
    const height = Math.round(l.height * scale);
    const box = { id: l.id, top, height };
    top += height;
    return box;
  });
}

/**
 * Places every node. Within a lane, nodes that would overlap horizontally are
 * pushed onto alternating rows above and below the lane's centre line.
 */
export function layout(
  items: readonly { slug: string; date: string; kind: Release["kind"]; credit: Release["credit"] }[],
  pxPerYear: number,
  visible: readonly LaneId[],
  scale = 1
): Map<string, Placed> {
  const boxes = new Map(laneBoxes(visible, scale).map((b) => [b.id, b]));
  const out = new Map<string, Placed>();
  const ROW_ORDER = [0, -1, 1, -2, 2];
  const GAP = 8;

  for (const box of boxes.values()) {
    const inLane = items
      .filter((r) => laneOf(r) === box.id)
      .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
    const rowRight = ROW_ORDER.map(() => -Infinity);
    const step = Math.max(10, (box.height - 56) / 4);

    for (const r of inLane) {
      const size = sizeOf(r);
      const x = xOf(r.date, pxPerYear);
      let row = rowRight.findIndex((right) => x - size / 2 >= right + GAP);
      if (row === -1) row = rowRight.indexOf(Math.min(...rowRight));
      rowRight[row] = x + size / 2;
      out.set(r.slug, { x, y: box.top + box.height / 2 + ROW_ORDER[row] * step, size, lane: box.id });
    }
  }
  return out;
}

/** Does a release match a free-text search (title, artists, project or any track)? */
export function matches(
  r: { title: string; artists: string; project?: string | null; tracks: { title: string; artists: string }[] },
  query: string
) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = [r.title, r.artists, r.project ?? "", ...r.tracks.flatMap((t) => [t.title, t.artists])]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((w) => hay.includes(w));
}
