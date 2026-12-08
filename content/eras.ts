import { projects, type Release } from "./catalog";

/**
 * The intro's "Eras" chapter: every duo project from the catalogue (dates,
 * labels, official cover art), plus a hand-picked colour and one-line hook.
 */

type EraStyle = { tone: { bg: string; ink: string }; hook: string; romanized?: string };

const STYLE: Record<string, EraStyle> = {
  "2-ka-pahada": { tone: { bg: "#0d0d10", ink: "#e8e2d4" }, hook: "Where it started. Every beat by Sez on the Beat." },
  bayaan: { tone: { bg: "#1a0f05", ink: "#ff9a3c" }, hook: "The debut album. The statement." },
  na: { tone: { bg: "#160406", ink: "#ff3b1f" }, hook: "Ten tracks, every title starting with न.", romanized: "Na" },
  nayaab: { tone: { bg: "#03141a", ink: "#3ddcff" }, hook: "Rare. Two years in the making." },
  "lunch-break": { tone: { bg: "#161404", ink: "#f5e04a" }, hook: "30 tracks. The last one on Azadi." },
  shakti: { tone: { bg: "#170606", ink: "#ff5a3c" }, hook: "Part one of Dinkar's 'Shakti Aur Kshama'." },
  kshama: { tone: { bg: "#0f0618", ink: "#b77bff" }, hook: "Part two. Forgiveness, on their own label." },
  "dl91-fm": { tone: { bg: "#06140c", ink: "#4dff9a" }, hook: "The whole DL91 crew on one tape, every beat by Hurricane." },
  "don-t-try-this-at-home": { tone: { bg: "#140a02", ink: "#ffb020" }, hook: "Seedhe Maut × KR$NA. Six tracks." },
};

export type Era = Release & EraStyle & { year: number };

export const eras: Era[] = projects.map((p) => ({
  ...p,
  ...(STYLE[p.slug] ?? { tone: { bg: "#0b0a0e", ink: "#f4f1ea" }, hook: p.note ?? "" }),
  year: Number(p.date.slice(0, 4)),
}));

export const duo = [
  {
    slug: "encore",
    alias: "Encore ABJ",
    name: "Abhijay Negi",
    media: "encore",
    // Genius artist photo (genius.com/artists/Encore-abj); same orange-backdrop shoot as `duoPhoto`. A local /media/encore.jpg overrides it.
    photo: "https://images.genius.com/c52bbd4928c5ce7583a434b38ca37312.621x621x1.jpg",
    line: "From Pauri Garhwal. Co-ran Spit Dope Inc., Delhi's underground battle league.",
  },
  {
    slug: "calm",
    alias: "Calm",
    name: "Siddhant Sharma",
    media: "calm",
    // Genius artist photo (genius.com/artists/Calm). A local /media/calm.jpg overrides it.
    photo: "https://images.genius.com/06b15579f0eb376d871beebd64e77f74.572x572x1.png",
    line: "From Nainital. His freestyle at Spit Dope caught Encore's attention. Also produces.",
  },
] as const;

/** The duo together: 2025 press shot by KYABC (Encore left in blue, Calm right in red), as published by Rolling Stone India. */
export const duoPhoto = {
  src: "https://rollingstoneindia.com/wp-content/uploads/2025/09/Seedhe-Maut-Press-Shots-2025-Credit-KYABC-web.jpg",
  alt: "Encore ABJ (left, blue jacket) and Calm (right, red jacket) of Seedhe Maut against a deep red backdrop",
  credit: "PHOTO: KYABC · 2025 PRESS SHOT · VIA ROLLING STONE INDIA",
};

export const origin = [
  "Delhi underground.",
  "Spit Dope Inc.",
  "A battle rap league.",
  "One freestyle.",
  "2017 - “Seedhe Maut Anthem”.",
  "Signed to Azadi Records.",
] as const;
