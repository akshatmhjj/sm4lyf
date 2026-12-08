"use client";

import { motion } from "motion/react";
import Link from "next/link";

/** Chapter 04: DL91 Era - their own label - and the door into the universe. */
export function Outro() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 py-24 text-center" aria-labelledby="dl91-title">
      <p className="font-mono text-xs tracking-[0.4em] text-[var(--accent)]">CHAPTER 04</p>
      <motion.h2
        id="dl91-title"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
        className="font-display mt-6 text-[30vw] leading-[0.8] sm:text-[22vw]"
      >
        DL<span className="text-[var(--accent)]">91</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-6 max-w-md text-[var(--fg)]/75"
      >
        After Lunch Break they left Azadi and built their own label, DL91 Era: Shakti and Kshama in 2024, the DL91 FM crew
        tape in 2025, Glastonbury, the 10-year SMX tour, and a joint EP with KR$NA in 2026.
      </motion.p>
      <div className="mt-12 flex flex-col items-center gap-3">
        <Link
          href="/universe"
          className="font-display group border border-[var(--accent)] px-8 py-4 text-xl tracking-wide uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          Enter the Universe <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </Link>
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">EVERY SONG · EVERY FEATURE · ON ONE MAP</span>
        <div className="mt-6 flex gap-6 font-mono text-[11px] tracking-[0.3em]">
          <Link href="/start" className="underline decoration-white/25 underline-offset-8 transition-colors hover:text-[var(--accent)]">
            NEW? START HERE
          </Link>
          <Link href="/music" className="underline decoration-white/25 underline-offset-8 transition-colors hover:text-[var(--accent)]">
            SONGS
          </Link>
          <Link href="/albums" className="underline decoration-white/25 underline-offset-8 transition-colors hover:text-[var(--accent)]">
            ALBUMS
          </Link>
        </div>
      </div>
    </section>
  );
}
