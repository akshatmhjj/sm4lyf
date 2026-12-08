import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { albums, songs } from "@/content/music";
import { featureSongs } from "@/content/features";
import { evolution, live } from "@/content/gallery";
import { duoPhoto } from "@/content/eras";
import { merch, STORE } from "@/content/merch";

export const metadata: Metadata = {
  title: "About",
  description: "What The Nation Station is: a fan-made home for seedhe maut and the SM Nation — why it exists, where it all comes from, and who made the photos.",
  openGraph: { images: [duoPhoto.src] },
};

const SECTIONS = [
  { href: "/", label: "The story", note: "Scroll it like a short film" },
  { href: "/universe", label: "The map", note: "Every release on one timeline" },
  { href: "/music", label: "Every song", count: songs.length },
  { href: "/albums", label: "Albums", count: albums.length },
  { href: "/features", label: "Features", count: featureSongs.length },
  { href: "/artists", label: "Encore × Calm", note: "Two halves, one name" },
  { href: "/merch", label: "Merch", count: merch.length },
  { href: "https://www.seedhemaut.com", label: "The real thing", note: "Their official site ↗" },
];

const RULES = [
  { k: "Real photos only", v: "Nothing generic. Every photo shows them, and every one is credited and links back to where it was published." },
  { k: "Facts you can check", v: "Every release links to where it was confirmed. If a date isn't certain, the site says so instead of guessing." },
  { k: "No songs uploaded", v: "Only the short official previews and the official players. For the full thing, go stream it where they get paid." },
  { k: "Nothing for sale", v: "The merch page is a window. Every piece opens on MAAL, their own store." },
];

const SUPPORT = [
  { label: "seedhemaut.com", url: "https://www.seedhemaut.com" },
  { label: "MAAL store", url: STORE },
  { label: "YouTube", url: "https://www.youtube.com/@SeedheMaut" },
  { label: "Instagram", url: "https://www.instagram.com/seedhemaut/" },
  { label: "Encore ABJ", url: "https://www.instagram.com/encoreabj/" },
  { label: "Calm", url: "https://www.instagram.com/theycallmecalm/" },
];

export default function AboutPage() {
  // Everyone whose photo is on the site, once each, as credited.
  const credits = [...new Set([duoPhoto.credit, ...evolution.map((f) => f.credit), ...live.map((f) => f.credit)])];
  const band = [evolution[0], evolution[3], evolution.at(-2)!];

  return (
    <div className="pb-16">
      <header className="px-4 pt-10 pb-12 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">ABOUT THIS PLACE</p>
        <h1 className="font-display mt-3 text-[17vw] leading-[0.82] uppercase sm:text-[10vw]">
          The Nation
          <br />
          Station<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--fg)]/80 sm:text-xl">
          A fan-made home for seedhe maut and the SM Nation. Every bar, every era, every verse, all in one place, for the people who
          just found them and the ones who&apos;ve been here since Bayaan.
        </p>
      </header>

      {/* Then → now */}
      <div className="grid grid-cols-3 gap-1 sm:gap-2" aria-hidden>
        {band.map((f) => (
          <div key={f.src} className="relative aspect-[4/5] overflow-hidden bg-white/5 sm:aspect-[4/3]">
            <Image src={f.src} alt="" fill sizes="33vw" className="object-cover" style={{ objectPosition: f.position ?? "50% 40%" }} />
            <span className="font-display absolute bottom-2 left-3 text-3xl text-white/90 sm:text-5xl">{f.year}</span>
          </div>
        ))}
      </div>

      <section className="grid gap-10 px-4 py-16 sm:px-8 md:grid-cols-2" aria-labelledby="name-title">
        <div>
          <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">01 · THE NAME</p>
          <h2 id="name-title" className="font-display mt-3 text-4xl uppercase sm:text-5xl">
            Why “Nation Station”
          </h2>
        </div>
        <div className="space-y-4 text-[var(--fg)]/75">
          <p>
            seedhe maut&apos;s fans are the <strong className="text-[var(--fg)]">Nation</strong>: SM Nation, Seedhe Maut Nation. Their own
            site&apos;s line is “Join The Nation”. So this is the station: the stop where the Nation comes to find everything.
          </p>
          <p>
            And the duo&apos;s name? “Seedhe maut” was slang from Calm&apos;s brother, for going all in and giving something everything
            you&apos;ve got.
          </p>
        </div>
      </section>

      <section className="grid gap-10 border-t border-white/10 px-4 py-16 sm:px-8 md:grid-cols-2" aria-labelledby="story-title">
        <div>
          <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">02 · THE SHORT VERSION</p>
          <h2 id="story-title" className="font-display mt-3 text-4xl uppercase sm:text-5xl">
            Two rappers, one name
          </h2>
        </div>
        <div className="space-y-4 text-[var(--fg)]/75">
          <p>
            It starts at Spit Dope Inc., an underground battle-rap league in Delhi that Encore ABJ co-ran at Deer Park in Hauz Khas
            Village. Calm walked in and freestyled. Encore was listening.
          </p>
          <p>
            Encore ABJ is Abhijay Negi, from Pauri Garhwal. Calm is Siddhant Sharma, from Nainital, and he makes a lot of their beats too.
            Together they went from Delhi&apos;s underground to Bayaan, न, Nayaab and Lunch Break, then built their own home with DL91.
          </p>
          <p>Ten years in, they took it around the world on the SMX tour. The rest is on the map.</p>
        </div>
      </section>

      <section className="border-t border-white/10 px-4 py-16 sm:px-8" aria-labelledby="here-title">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">03 · WHAT&apos;S HERE</p>
        <h2 id="here-title" className="font-display mt-3 text-4xl uppercase sm:text-5xl">
          Where to go
        </h2>
        <ul className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((s) => (
            <li key={s.href} className="bg-[var(--bg)]">
              <Link
                href={s.href}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col justify-between gap-6 p-5 transition-colors hover:bg-white/[0.03]"
              >
                <span className="font-display text-3xl uppercase group-hover:text-[var(--accent)]">{s.label}</span>
                <span className="flex items-end justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
                  {s.count !== undefined ? <span className="font-display text-4xl tracking-normal text-[var(--fg)]">{s.count}</span> : <span>{s.note}</span>}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-white/10 px-4 py-16 sm:px-8" aria-labelledby="rules-title">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">04 · HOUSE RULES</p>
        <h2 id="rules-title" className="font-display mt-3 text-4xl uppercase sm:text-5xl">
          Done properly
        </h2>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          {RULES.map((r, i) => (
            <div key={r.k} className="border-l-2 border-[var(--accent)] pl-4">
              <dt className="font-display text-2xl uppercase">
                <span className="mr-2 font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                {r.k}
              </dt>
              <dd className="mt-2 text-[var(--fg)]/70">{r.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-white/10 px-4 py-16 sm:px-8" aria-labelledby="credits-title">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">05 · CREDITS</p>
        <h2 id="credits-title" className="font-display mt-3 text-4xl uppercase sm:text-5xl">
          The photos
        </h2>
        <p className="mt-3 max-w-xl text-[var(--fg)]/70">
          Shown as they were published, with thanks to the photographers and the places that ran them.
        </p>
        <ul className="mt-6 columns-1 gap-8 font-mono text-[10px] tracking-[0.15em] text-[var(--muted)] sm:columns-2 lg:columns-3">
          {credits.map((c) => (
            <li key={c} className="mb-2 break-inside-avoid">
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-white/10 px-4 py-16 sm:px-8" aria-labelledby="official-title">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">06 · NOT OFFICIAL</p>
            <h2 id="official-title" className="font-display mt-3 text-4xl uppercase sm:text-5xl">
              Made by a fan, for fans
            </h2>
            <p className="mt-4 text-[var(--fg)]/70">
              The Nation Station isn&apos;t connected to seedhe maut, DL91, Azadi Records or any label or publication. The music, artwork,
              names and logos belong to their owners. If something of yours is here and you&apos;d like it credited differently or taken
              down, just reach out.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">GO SUPPORT THE REAL THING</p>
            <ul className="mt-4 grid grid-cols-2 gap-px bg-white/10">
              {SUPPORT.map((s) => (
                <li key={s.url} className="bg-[var(--bg)]">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 p-4 font-mono text-xs tracking-[0.15em] uppercase hover:text-[var(--accent)]"
                  >
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="font-display mt-16 text-center text-3xl uppercase sm:text-5xl">
          Join the Nation <span className="text-[var(--accent)]">⚔️</span>
        </p>
      </section>
    </div>
  );
}
