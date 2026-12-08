"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export type WallAlbum = {
  slug: string;
  title: string;
  romanized?: string;
  hook: string;
  kind: string;
  year: string;
  date: string;
  artwork: string | null;
  tone: { bg: string; ink: string };
  tracks: number;
  length: string;
  by: string;
  solo: boolean;
};

/** The albums page: a quick-jump strip of covers, then one full-bleed band per record. */
export function AlbumWall({ albums }: { albums: WallAlbum[] }) {
  return (
    <>
      <nav aria-label="Jump to an album" className="no-scrollbar sticky top-[56px] z-40 flex gap-2 overflow-x-auto border-y border-white/10 bg-[var(--bg)]/85 px-4 py-2 backdrop-blur-xl sm:px-8">
        {albums.map((a) => (
          <a
            key={a.slug}
            href={`#${a.slug}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(a.slug)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            }}
            className="group relative h-11 w-11 shrink-0 overflow-hidden rounded-sm ring-1 ring-white/10 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            title={`${a.title} (${a.year})`}
          >
            {a.artwork && <Image src={a.artwork} alt={a.title} fill sizes="44px" className="object-cover" />}
            <span className="absolute inset-x-0 bottom-0 h-0.5 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: a.tone.ink }} />
          </a>
        ))}
      </nav>

      <ol>
        {albums.map((a, i) => (
          <li key={a.slug}>
            {a.solo && !albums[i - 1]?.solo && (
              <div className="px-4 pt-24 pb-6 sm:px-8">
                <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">ON THEIR OWN</p>
                <h2 className="font-display mt-2 text-6xl uppercase sm:text-8xl">Solo</h2>
              </div>
            )}
            <Band album={a} index={i} flip={i % 2 === 1} />
          </li>
        ))}
      </ol>
    </>
  );
}

function Band({ album: a, index, flip }: { album: WallAlbum; index: number; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // As the band scrolls in, the record slides out from behind its sleeve.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const slide = useTransform(scrollYProgress, [0.15, 1], ["0%", flip ? "-42%" : "42%"]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, flip ? -140 : 140]);
  const yearY = useTransform(scrollYProgress, [0, 1], ["30%", "0%"]);

  return (
    <section
      ref={ref}
      id={a.slug}
      aria-labelledby={`t-${a.slug}`}
      className="relative scroll-mt-[112px] overflow-hidden border-t border-white/5"
      style={{ background: `radial-gradient(120% 120% at ${flip ? "85%" : "15%"} 50%, ${a.tone.ink}22, ${a.tone.bg} 55%, var(--bg))` }}
    >
      {/* giant year behind everything */}
      <motion.span
        aria-hidden
        style={{ y: reduce ? 0 : yearY, WebkitTextStroke: `1px ${a.tone.ink}40` }}
        className={`font-display pointer-events-none absolute -bottom-[0.18em] text-[38vw] leading-none text-transparent select-none sm:text-[26vw] ${flip ? "left-0" : "right-0"}`}
      >
        {a.year}
      </motion.span>

      <Link
        href={`/albums/${a.slug}`}
        className={`group relative mx-auto flex max-w-[1400px] flex-col items-center gap-10 px-6 py-16 focus-visible:outline-none sm:px-10 md:gap-16 md:py-24 ${flip ? "md:flex-row-reverse" : "md:flex-row"}`}
      >
        {/* sleeve + record */}
        <div className="relative w-[68vw] max-w-[460px] shrink-0 md:w-[38vw]">
          <motion.div aria-hidden className="absolute inset-[3%] z-0" style={{ x: reduce ? (flip ? "-30%" : "30%") : slide }}>
            <motion.div
              className="relative h-full w-full rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              style={{
                rotate: reduce ? 0 : spin,
                background:
                  "radial-gradient(circle, transparent 30%, rgba(255,255,255,0.05) 30.5%, transparent 31%), repeating-radial-gradient(circle, #0b0b0d 0 1.5px, #17171a 1.5px 3px)",
              }}
            >
              <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(255,255,255,0.09)_40deg,transparent_80deg,transparent_180deg,rgba(255,255,255,0.07)_220deg,transparent_260deg)]" />
              <span className="absolute inset-[34%] overflow-hidden rounded-full ring-2" style={{ ["--tw-ring-color" as string]: a.tone.ink }}>
                {a.artwork && <Image src={a.artwork} alt="" fill sizes="160px" className="object-cover" />}
              </span>
              <span className="absolute inset-[48.5%] rounded-full bg-[var(--bg)]" />
            </motion.div>
          </motion.div>

          <div
            className="relative z-10 aspect-square overflow-hidden rounded-sm transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
            style={{ boxShadow: `0 40px 100px -30px ${a.tone.ink}99, 0 0 0 1px rgba(255,255,255,0.06)` }}
          >
            {a.artwork ? (
              <Image
                src={a.artwork}
                alt={`${a.title} cover art`}
                fill
                priority={index < 2}
                sizes="(min-width: 768px) 38vw, 68vw"
                className="object-cover"
              />
            ) : (
              <div className="font-display flex h-full items-center justify-center text-5xl uppercase" style={{ background: a.tone.bg, color: a.tone.ink }}>
                {a.title}
              </div>
            )}
            <span className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10" aria-hidden />
          </div>
        </div>

        {/* words */}
        <div className={`relative z-10 w-full max-w-xl ${flip ? "md:text-right" : ""}`}>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: a.tone.ink }}>
            {String(index + 1).padStart(2, "0")} - {a.kind} · {a.date}
          </p>
          <h3
            id={`t-${a.slug}`}
            className="font-display mt-3 text-[16vw] leading-[0.82] break-words uppercase transition-colors duration-300 md:text-[7vw]"
            style={{ color: "var(--fg)" }}
          >
            <span className="bg-[length:0%_100%] bg-left bg-no-repeat bg-clip-text transition-[background-size] duration-500 group-hover:bg-[length:100%_100%] group-hover:text-transparent" style={{ backgroundImage: `linear-gradient(${a.tone.ink}, ${a.tone.ink})` }}>
              {a.title}
            </span>
          </h3>
          {a.romanized && <p className="font-display mt-1 text-2xl text-[var(--fg)]/45 uppercase">{a.romanized}</p>}
          {a.solo && <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-[var(--fg)]/60 uppercase">{a.by}</p>}
          {a.hook && <p className="mt-5 text-lg text-[var(--fg)]/75">{a.hook}</p>}
          <p className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.25em] text-[var(--fg)]/60 uppercase ${flip ? "md:justify-end" : ""}`}>
            <span>{a.tracks} tracks</span>
            {a.length && <span>{a.length}</span>}
            <span className="inline-flex items-center gap-2 text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
              Open album <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </p>
        </div>
      </Link>
    </section>
  );
}
