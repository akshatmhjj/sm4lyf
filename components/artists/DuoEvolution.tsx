"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Frame } from "@/content/gallery";

/**
 * "How they got here": the page pins, and scrolling down slides the years past sideways.
 * Older photos start faded (grey, a little sepia) and come up to full colour as you reach now;
 * hovering any frame brings it to full colour straight away.
 */
export function DuoEvolution({ frames }: { frames: Frame[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const first = frames[0].year;
  const last = frames.at(-1)!.year;
  const pinned = !reduced;

  return (
    <section
      ref={section}
      aria-labelledby="evo-title"
      className="relative border-t border-white/10"
      style={pinned ? { height: `calc(100svh - 56px + ${dist}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-[56px] flex h-[calc(100svh-56px)] flex-col overflow-hidden" : "flex flex-col py-16"}>
        <header className="flex items-end justify-between gap-4 px-4 pt-8 sm:px-8 sm:pt-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">HOW THEY GOT HERE</p>
            <h2 id="evo-title" className="font-display mt-2 text-5xl leading-none uppercase sm:text-7xl">
              {first} <span className="text-[var(--muted)]">→</span> {last}
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-[var(--fg)]/55 sm:block">
            {frames.length} frames, oldest first. Keep scrolling - the colour comes back as they get closer to now.
          </p>
        </header>

        <div className={`flex min-h-0 flex-1 items-center ${pinned ? "" : "no-scrollbar snap-x snap-mandatory overflow-x-auto"}`}>
          <motion.ol ref={track} style={pinned ? { x } : undefined} className="evo-track flex items-center gap-6 px-4 pb-4 sm:gap-10 sm:px-8">
            {frames.map((f, i) => {
              const age = (last - f.year) / Math.max(1, last - first);
              const isNow = i === frames.length - 1;
              return (
                <li key={f.src} className="evo-frame group relative shrink-0 snap-center">
                  <span
                    className="evo-year font-display pointer-events-none absolute -top-[0.55em] -left-1 z-10 leading-none text-transparent select-none"
                    style={{ WebkitTextStroke: `1px ${isNow ? "var(--accent)" : "rgba(244,241,234,0.45)"}` }}
                    aria-hidden
                  >
                    {f.year}
                  </span>
                  <figure>
                    <div
                      className="relative aspect-[4/3] overflow-hidden bg-white/5"
                      style={isNow ? { boxShadow: "0 0 0 1px var(--accent), 0 30px 80px -30px var(--accent)" } : undefined}
                    >
                      <Image
                        src={f.src}
                        alt={f.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, (min-width: 640px) 56vw, 80vw"
                        className="object-cover transition-[filter,transform] duration-700 group-hover:scale-[1.04] group-hover:!filter-none"
                        style={{
                          objectPosition: f.position ?? "50% 40%",
                          filter: `grayscale(${(age * 0.85).toFixed(2)}) sepia(${(age * 0.35).toFixed(2)}) contrast(${(1 + age * 0.08).toFixed(2)})`,
                        }}
                      />
                      {/* Film grain on the older frames. */}
                      <div className="film pointer-events-none absolute inset-0" style={{ opacity: 0.15 + age * 0.45 }} aria-hidden />
                    </div>
                    <figcaption className="mt-3">
                      <p className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-2xl uppercase sm:text-3xl" style={isNow ? { color: "var(--accent)" } : undefined}>
                          {f.title}
                        </span>
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm text-[var(--fg)]/70">{f.caption}</p>
                      <a
                        href={f.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block font-mono text-[9px] tracking-[0.2em] text-[var(--muted)] hover:text-[var(--fg)]"
                      >
                        {f.credit} ↗
                      </a>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </motion.ol>
        </div>

        {/* Progress rail: one tick per year, filling as you scroll. */}
        {pinned && (
          <div className="px-4 pb-6 sm:px-8" aria-hidden>
            <div className="relative h-px bg-white/15">
              <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--accent)]" style={{ scaleX: scrollYProgress }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">
              {[...new Set(frames.map((f) => f.year))].map((y) => (
                <span key={y}>{y}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * On stage: a strip of film running sideways. Frames stay small and uncropped (16:9, like the
 * originals), so the compressed web copies still look sharp. Hover pauses the strip.
 */
export function LiveWall({ frames }: { frames: Frame[] }) {
  const reduced = useReducedMotion();
  const strip = (copy: number) =>
    frames.map((f, i) => (
      <li key={`${copy}-${f.src}`} className="mr-3 w-[240px] shrink-0 sm:w-[300px]" aria-hidden={copy > 0 || undefined}>
        <a
          href={f.source}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={copy > 0 ? -1 : undefined}
          className="group block"
        >
          <div className="relative aspect-video overflow-hidden bg-white/5 ring-1 ring-black">
            <Image
              src={f.src}
              alt={copy > 0 ? "" : f.alt}
              fill
              sizes="300px"
              className="object-cover saturate-[0.7] transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:saturate-100"
            />
            <div className="film pointer-events-none absolute inset-0 opacity-25" aria-hidden />
          </div>
          <p className="mt-2 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">
            <span className="block truncate text-[var(--fg)]/80 uppercase group-hover:text-[var(--fg)]">
              <span className="mr-2 text-[var(--accent)] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {f.title}
              {f.year ? ` · ${f.year}` : ""}
            </span>
            <span className="mt-1 block truncate">{f.credit}</span>
          </p>
        </a>
      </li>
    ));

  return (
    <section className="py-16" aria-labelledby="live-title">
      <div className="flex items-end justify-between gap-4 px-4 sm:px-8">
        <div>
          <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">ON STAGE</p>
          <h2 id="live-title" className="font-display mt-2 text-5xl leading-none uppercase sm:text-7xl">
            Live
          </h2>
        </div>
        <p className="hidden max-w-xs text-right text-sm text-[var(--fg)]/55 sm:block">
          Contact sheet from the road. Hover to hold a frame, click for the source.
        </p>
      </div>

      {/* The film: sprocket holes top and bottom, frames in between. */}
      <div className={`reel-film mt-8 py-5 pl-3 ${reduced ? "no-scrollbar overflow-x-auto" : "overflow-hidden"}`}>
        <ol className={`flex w-max ${reduced ? "" : "reel"}`}>
          {strip(0)}
          {!reduced && strip(1)}
        </ol>
      </div>
    </section>
  );
}
