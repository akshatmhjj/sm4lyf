import { catalog, releases, type Release } from "./catalog";
import { duo } from "./eras";
import { albums, songs, type Song } from "./music";

/**
 * Encore ABJ and Calm, one profile each. Bio lines are written in our own words
 * from the sources listed with them; the work lists are derived from the catalogue.
 */

type Fact = { k: string; v: string };
type Source = { label: string; url: string };

type Profile = {
  slug: "encore" | "calm";
  color: string;
  /** Big outlined word that runs behind the portrait. */
  marquee: string;
  roles: string[];
  facts: Fact[];
  bio: string[];
  links: Source[];
  sources: Source[];
};

const WIKI = { label: "Wikipedia - Seedhe Maut", url: "https://en.wikipedia.org/wiki/Seedhe_Maut" };

const PROFILES: Profile[] = [
  {
    slug: "encore",
    color: "#ff3b1f",
    marquee: "ENCORE ABJ",
    roles: ["Rapper", "Songwriter"],
    facts: [
      { k: "Real name", v: "Abhijay Negi" },
      { k: "From", v: "Pauri Garhwal, Uttarakhand" },
      { k: "Base", v: "Delhi" },
      { k: "Before the duo", v: "Co-ran Spit Dope Inc." },
    ],
    bio: [
      "Before seedhe maut there was Spit Dope Inc. - a Delhi underground battle-rap league Encore ran with MC Kode at Deer Park in Hauz Khas Village. It's where he heard Calm freestyle, and where the duo started.",
      "On record he's the sprinter: dense, switch-on-a-dime flows and punchlines stacked so tight they need a rewind. Outside the duo he's been the scene's go-to guest verse since 2017 - Raga, Yungsta, Frappe Ash, Prabh Deep, and a long list of DL91 names.",
      "His solo run started with “Ghar Pe Raho” in 2020 and led to EE in 2026, his first full project, made with the DL91 Era crew.",
    ],
    links: [
      { label: "Instagram", url: "https://www.instagram.com/encoreabj/" },
      { label: "Apple Music", url: "https://music.apple.com/in/artist/1112331589" },
      { label: "Genius", url: "https://genius.com/artists/Encore-abj" },
    ],
    sources: [WIKI, { label: "Genius - Encore ABJ", url: "https://genius.com/artists/Encore-abj" }],
  },
  {
    slug: "calm",
    color: "#3ddcff",
    marquee: "CALM",
    roles: ["Rapper", "Producer"],
    facts: [
      { k: "Real name", v: "Siddhant Sharma" },
      { k: "From", v: "Nainital, Uttarakhand" },
      { k: "Base", v: "Delhi" },
      { k: "The name", v: "“Seedhe maut” was his brother's slang" },
    ],
    bio: [
      "Calm walked into Spit Dope Inc. and freestyled; Encore was listening. The name they chose came from Calm's brother, whose slang “seedhe maut” meant giving something everything you've got.",
      "He started out rapping in English and switched to Hindi on “Class Sikh Maut Vol. 2” with Prabh Deep - and never looked back. He's also the duo's in-house producer: he's made many of their beats since Bayaan, and produced most of Lunch Break himself.",
      "Solo, he's crossed borders - “Stadium Coupe” put him next to American rapper Smino in 2026 - and PentHouse Tapes, Vol. 1 is his first project, with the DL91 Era crew.",
    ],
    links: [
      { label: "Instagram", url: "https://www.instagram.com/theycallmecalm/" },
      { label: "Genius", url: "https://genius.com/artists/Calm" },
    ],
    sources: [
      WIKI,
      { label: "Rolling Stone India - Lunch Break interview", url: "https://rollingstoneindia.com/?p=131477" },
      { label: "Genius - Calm", url: "https://genius.com/artists/Calm" },
    ],
  },
];

export type Artist = Profile & { alias: string; name: string; photo: string; line: string; from: string };

export const artists: Artist[] = PROFILES.map((p) => {
  const base = duo.find((d) => d.slug === p.slug)!;
  const member = catalog.members.find((m) => m.slug === p.slug)!;
  return { ...p, alias: base.alias, name: base.name, photo: base.photo, line: base.line, from: member.from };
});

export const artistBySlug = new Map(artists.map((a) => [a.slug, a]));

/** Everything one member put out without the other: solo songs, their project, and features. */
export function workOf(slug: Artist["slug"]) {
  const mine = songs.filter((s) => s.credit === slug);
  const project = albums.find((a) => a.credit === slug) ?? null;
  const solo: Song[] = mine.filter((s) => !s.feature);
  const features: Song[] = mine.filter((s) => s.feature);
  const preDuo: Release[] = releases.filter((r) => r.credit === "both");
  const duoSongs = songs.filter((s) => s.credit === "duo" || s.credit === "both").length;
  return { mine, project, solo, features, preDuo, duoSongs };
}
