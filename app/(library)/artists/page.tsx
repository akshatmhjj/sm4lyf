import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { artists, workOf } from "@/content/artists";
import { DuoEvolution, LiveWall } from "@/components/artists/DuoEvolution";
import { duoPhoto } from "@/content/eras";
import { evolution, live } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Encore ABJ & Calm - seedhe maut",
  description: "The two halves of seedhe maut: Encore ABJ (Abhijay Negi) and Calm (Siddhant Sharma). Profiles, solo work and features.",
  openGraph: { images: [duoPhoto.src] },
};

/**
 * One photo, two doors. The 2025 press shot fills the screen and each half of it links to that
 * member; hovering one half drains the colour out of the other. Below, the two side by side.
 */
export default function ArtistsPage() {
  const [encore, calm] = artists;
  const rows = artists.map((a) => {
    const w = workOf(a.slug);
    return { a, w };
  });

  const compare: { k: string; v: (i: number) => string }[] = [
    { k: "Real name", v: (i) => rows[i].a.name },
    { k: "From", v: (i) => rows[i].a.from },
    { k: "Does", v: (i) => rows[i].a.roles.join(" · ") },
    { k: "Solo project", v: (i) => (rows[i].w.project ? `${rows[i].w.project!.title} (${rows[i].w.project!.date.slice(0, 4)})` : "-") },
    { k: "Solo songs", v: (i) => String(rows[i].w.solo.length) },
    { k: "Features", v: (i) => String(rows[i].w.features.length) },
  ];

  return (
    <div>
      {/* ---------- the photo, split into two doors ---------- */}
      <section
        className="group/duo relative isolate overflow-hidden bg-black md:h-[calc(100svh-56px)] [&:has(.door-calm:hover)_.dim-encore]:opacity-100 [&:has(.door-encore:hover)_.dim-calm]:opacity-100"
        aria-label="Pick a half"
      >
        <div className="relative aspect-[4/3] w-full md:absolute md:inset-0 md:aspect-auto">
          <Image src={duoPhoto.src} alt={duoPhoto.alt} fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
          {/* Each half can be drained of colour while the other is hovered. */}
          <div className="dim-encore pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-0 backdrop-brightness-[0.35] backdrop-grayscale transition-opacity duration-500" />
          <div className="dim-calm pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-0 backdrop-brightness-[0.35] backdrop-grayscale transition-opacity duration-500" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-black/40" />
        </div>

        <p className="pointer-events-none absolute inset-x-0 top-5 z-10 text-center font-mono text-[10px] tracking-[0.4em] text-white/80">
          TWO HALVES · ONE NAME
        </p>

        <div className="relative z-10 grid grid-cols-2 md:absolute md:inset-0">
          {[encore, calm].map((a, i) => (
            <Link
              key={a.slug}
              href={`/artists/${a.slug}`}
              className={`door-${a.slug} group/door relative flex flex-col justify-end p-4 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--accent)] sm:p-8 md:p-12 ${
                i ? "items-end text-right" : ""
              }`}
              aria-label={`${a.alias} - profile`}
            >
              <span className="font-mono text-[9px] tracking-[0.3em] sm:text-[10px]" style={{ color: a.color }}>
                0{i + 1} - {a.name.toUpperCase()}
              </span>
              <span
                className="font-display mt-1 text-[11vw] leading-[0.85] text-transparent uppercase transition-[color] duration-500 group-hover/door:text-[var(--fg)] md:text-[7.5vw]"
                style={{ WebkitTextStroke: `1.5px ${a.color}` }}
              >
                {a.alias}
              </span>
              <span className="mt-3 hidden max-w-xs text-sm text-[var(--fg)]/75 md:block">{a.line}</span>
              <span
                className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase transition-transform duration-300 group-hover/door:translate-x-1"
                style={{ color: a.color }}
              >
                Profile →
              </span>
            </Link>
          ))}
        </div>

        <p className="pointer-events-none absolute right-3 bottom-2 z-10 hidden font-mono text-[9px] tracking-[0.25em] text-white/50 md:block">
          {duoPhoto.credit}
        </p>
        {/* The seam. */}
        <div className="pointer-events-none absolute inset-y-[12%] left-1/2 z-10 hidden w-px bg-gradient-to-b from-transparent via-white/30 to-transparent md:block" />
      </section>

      <DuoEvolution frames={evolution} />
      <LiveWall frames={live} />

      {/* ---------- side by side ---------- */}
      <section className="px-4 py-16 sm:px-8 lg:py-24" aria-labelledby="compare-title">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">SIDE BY SIDE</p>
        <h2 id="compare-title" className="font-display mt-3 text-5xl leading-none uppercase sm:text-7xl">
          Encore <span className="text-[var(--muted)]">×</span> Calm
        </h2>
        <p className="mt-4 max-w-xl text-[var(--fg)]/65">
          Met at a Delhi battle league, been one name since - {workOf("encore").duoSongs} songs as seedhe maut, and a run of their own on the side.
        </p>

        <dl className="mt-10 border-t border-white/10">
          <div className="grid grid-cols-[1fr_1fr] gap-4 border-b border-white/10 py-4 sm:grid-cols-[180px_1fr_1fr]">
            <span className="hidden sm:block" />
            {[encore, calm].map((a) => (
              <Link key={a.slug} href={`/artists/${a.slug}`} className="font-display text-3xl uppercase hover:underline sm:text-4xl" style={{ color: a.color }}>
                {a.alias}
              </Link>
            ))}
          </div>
          {compare.map((row) => (
            <div key={row.k} className="grid grid-cols-[1fr_1fr] gap-x-4 gap-y-1 border-b border-white/10 py-4 sm:grid-cols-[180px_1fr_1fr]">
              <dt className="col-span-2 font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase sm:col-span-1 sm:pt-1">{row.k}</dt>
              <dd className="text-[15px]">{row.v(0)}</dd>
              <dd className="text-[15px]">{row.v(1)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
