"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
gsap.registerPlugin(ScrollTrigger);

/** Slim, serialisable view of an era - the full catalogue stays on the server. */
export type EraCard = {
  slug: string;
  title: string;
  romanized?: string;
  year: number;
  dateLabel: string;
  kind: string;
  label: string | null;
  hook: string;
  trackCount: number;
  tone: { bg: string; ink: string };
};

const KIND: Record<string, string> = { album: "Album", mixtape: "Mixtape", ep: "EP", compilation: "Compilation" };
type Era = EraCard;

/**
 * Chapter 03: the eras. On wide screens the section pins and scrolls sideways
 * while the background shifts into each era's colour. On phones and with
 * reduced motion it is a plain vertical stack.
 */
export function Eras({ eras, covers }: { eras: Era[]; covers: Record<string, ReactNode> }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(eras.length - 1, Math.floor(self.progress * eras.length));
            gsap.to(el, { backgroundColor: eras[i].tone.bg, duration: 0.5, overwrite: true });
          },
        },
      });
      tr.querySelectorAll<HTMLElement>("[data-cover]").forEach((c) => {
        gsap.fromTo(
          c,
          { scale: 0.85, rotate: -4 },
          {
            scale: 1,
            rotate: 0,
            ease: "none",
            scrollTrigger: { trigger: c, containerAnimation: tween, start: "left right", end: "center center", scrub: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, [eras]);

  return (
    <section ref={root} className="relative overflow-hidden" aria-labelledby="eras-title">
      <div ref={track} className="flex flex-col md:h-svh md:w-max md:flex-row md:items-center">
        <header className="flex shrink-0 flex-col justify-center px-4 py-24 md:w-[60vw] md:px-12">
          <p className="font-mono text-xs tracking-[0.4em] text-[var(--accent)]">CHAPTER 03</p>
          <h2 id="eras-title" className="font-display mt-4 text-[14vw] leading-[0.85] uppercase md:text-[8vw]">
            The
            <br />
            Eras
          </h2>
          <p className="mt-6 max-w-sm text-[var(--muted)]">
            2017 to now. {eras.length} projects, and every one changed the sound. Scroll through them.
          </p>
        </header>

        {eras.map((e, i) => (
          <article
            key={e.slug}
            className="relative flex shrink-0 flex-col gap-6 px-4 py-16 md:h-svh md:w-[85vw] md:flex-row md:items-center md:px-12 lg:w-[70vw]"
            style={{ ["--ink" as string]: e.tone.ink }}
          >
            <span
              className="font-display pointer-events-none absolute top-6 right-4 text-[30vw] leading-none opacity-[0.07] select-none md:top-auto md:text-[22vw]"
              style={{ color: e.tone.ink }}
              aria-hidden
            >
              {e.year}
            </span>
            <div data-cover className="aspect-square w-full shrink-0 md:w-[38vh] lg:w-[48vh]">
              {covers[e.slug]}
            </div>
            <div className="relative">
              <p className="font-mono text-xs tracking-[0.3em]" style={{ color: e.tone.ink }}>
                {String(i + 1).padStart(2, "0")} · {(KIND[e.kind] ?? e.kind).toUpperCase()}
                {e.label ? ` · ${e.label.toUpperCase()}` : ""}
              </p>
              <h3 className="font-display mt-3 text-[14vw] leading-[0.85] uppercase md:text-[6vw]">{e.title}</h3>
              {e.romanized && <p className="mt-1 font-mono text-sm text-[var(--muted)]">“{e.romanized}”</p>}
              <p className="mt-4 max-w-xs text-lg text-[var(--fg)]/80">{e.hook}</p>
              <p className="mt-6 font-mono text-xs text-[var(--muted)]">
                {e.dateLabel} · {e.trackCount} {e.trackCount === 1 ? "TRACK" : "TRACKS"}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
