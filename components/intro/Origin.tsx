"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/** Chapter 01: the origin story, one line at a time, scrubbed by scroll. */
export function Origin({ lines }: { lines: readonly string[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = el.querySelectorAll<HTMLElement>("[data-line]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: `+=${lines.length * 60}%`, scrub: 0.6, pin: "[data-pin]" },
      });
      items.forEach((item, i) => {
        tl.fromTo(
          item,
          { opacity: 0.08, x: i % 2 ? 60 : -60, filter: "blur(6px)" },
          { opacity: 1, x: 0, filter: "blur(0px)", duration: 1 },
          i
        );
      });
      tl.to(el.querySelector("[data-stamp]"), { scale: 1, opacity: 1, rotate: -8, duration: 0.6 }, lines.length - 0.5);
    });
    return () => mm.revert();
  }, [lines.length]);

  return (
    <section ref={root} className="relative overflow-x-clip" aria-labelledby="origin-title">
      <div data-pin className="flex min-h-svh flex-col justify-center px-4 py-24 sm:px-12">
        <p className="font-mono text-xs tracking-[0.4em] text-[var(--accent)]">CHAPTER 01</p>
        <h2 id="origin-title" className="sr-only">
          Origin
        </h2>
        <ol className="mt-6 space-y-2">
          {lines.map((l, i) => (
            <li
              key={l}
              data-line
              className={`font-display text-[11vw] leading-[0.95] uppercase sm:text-[6.5vw] ${
                i === lines.length - 2 ? "text-[var(--accent)]" : ""
              }`}
            >
              {l}
            </li>
          ))}
        </ol>
        <div
          data-stamp
          className="font-display pointer-events-none absolute right-6 bottom-16 origin-center scale-150 border-4 border-[var(--accent)] px-4 py-2 text-2xl text-[var(--accent)] opacity-0 sm:right-16 sm:text-4xl"
          aria-hidden
        >
          AZADI · 2017
        </div>
      </div>
    </section>
  );
}
