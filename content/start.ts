/**
 * "Where to start": a short, hand-picked way into the catalogue - five songs per era,
 * oldest first. Picks are looked up by title inside the release they came out on, so a
 * typo fails the test instead of silently dropping a song.
 */
import { getRelease } from "./catalog";
import { albumBySlug, songFor, type Song } from "./music";

type Pick = [release: string, title: string];

type Chapter = {
  id: string;
  years: string;
  title: string;
  line: string;
  /** The release whose colours the chapter borrows. */
  tone: string;
  picks: Pick[];
};

const CHAPTERS: Chapter[] = [
  {
    id: "come-up",
    years: "2017 – 2018",
    title: "The come-up",
    line: "The first EP and the debut album. Raw, fast and loud.",
    tone: "bayaan",
    picks: [
      ["2-ka-pahada", "Seedhe Maut Anthem"],
      ["bayaan", "Shaktimaan"],
      ["bayaan", "Meri Baggi"],
      ["bayaan", "Kyu"],
      ["bayaan", "Chalta Reh"],
    ],
  },
  {
    id: "na",
    years: "2019 – 2021",
    title: "The न tape",
    line: "Singles through lockdown, then ten tracks that all start with न.",
    tone: "na",
    picks: [
      ["101", "101"],
      ["na", "Namastute"],
      ["na", "Naamcheen"],
      ["na", "Nanchaku"],
      ["na", "Nawazuddin"],
    ],
  },
  {
    id: "nayaab",
    years: "2022",
    title: "Nayaab",
    line: "The second album. Slower, deeper, two years in the making.",
    tone: "nayaab",
    picks: [
      ["nayaab", "Nayaab"],
      ["nayaab", "Toh Kya"],
      ["nayaab", "Maina"],
      ["nayaab", "Kohra"],
      ["nayaab", "Rajdhani"],
    ],
  },
  {
    id: "lunch-break",
    years: "2023",
    title: "Lunch Break",
    line: "Thirty tracks of pure rap. Pick any five, these are a good five.",
    tone: "lunch-break",
    picks: [
      ["lunch-break", "11K"],
      ["lunch-break", "Kya Challa"],
      ["lunch-break", "Pushpak Vimaan"],
      ["lunch-break", "Champions"],
      ["lunch-break", "Khatta Flow"],
    ],
  },
  {
    id: "shakti-kshama",
    years: "2024",
    title: "Shakti aur Kshama",
    line: "Two EPs named after Dinkar's poem, and the year they went independent.",
    tone: "kshama",
    picks: [
      ["shakti", "Raat Ki Rani"],
      ["shakti", "Naksha"],
      ["shutdown", "SHUTDOWN"],
      ["kshama", "Round 3"],
      ["kshama", "Shakti Aur Kshama"],
    ],
  },
  {
    id: "now",
    years: "2025 – 2026",
    title: "Right now",
    line: "The DL91 crew tape, solo projects, and the KR$NA EP.",
    tone: "don-t-try-this-at-home",
    picks: [
      ["dl91-fm", "Capital Rap (feat. Lil Bhavi)"],
      ["pancake", "Pancake"],
      ["dilli-jale-roz", "Dilli Jale Roz"],
      ["buzz", "BUZZ"],
      ["don-t-try-this-at-home", "Mujhe Nahi Chahiye"],
    ],
  },
  {
    id: "solo",
    years: "2026",
    title: "On their own",
    line: "Encore ABJ's EE and Calm's Penthouse Tapes, two sides of the same name.",
    tone: "ee",
    picks: [
      ["ee", "ALL CAPS"],
      ["ee", "Neelam Aur Neeli"],
      ["penthouse-tapes-vol-1", "KHO KHO"],
      ["penthouse-tapes-vol-1", "RINGTONE"],
      ["penthouse-tapes-vol-1", "ROOTS"],
    ],
  },
];

export type StartChapter = Omit<Chapter, "picks" | "tone"> & {
  tone: { bg: string; ink: string };
  cover: string | null;
  songs: Song[];
};

/** Resolve one pick, or null when the title isn't on that release. */
export function resolvePick([release, title]: Pick): Song | null {
  const r = getRelease(release);
  return r ? songFor({ title }, r) : null;
}

export const startChapters: StartChapter[] = CHAPTERS.map(({ picks, tone, ...c }) => ({
  ...c,
  tone: albumBySlug.get(tone)?.tone ?? { bg: "#0b0a0e", ink: "#f4f1ea" },
  cover: albumBySlug.get(tone)?.artwork ?? null,
  songs: picks.map(resolvePick).filter((s): s is Song => !!s),
}));

/** Every pick, for the test. */
export const allPicks = CHAPTERS.flatMap((c) => c.picks);
