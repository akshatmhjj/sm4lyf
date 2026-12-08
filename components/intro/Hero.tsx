"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ResolvedMedia } from "@/lib/media";

const TICKER = ["2 KA PAHADA", "BAYAAN", "न", "NAYAAB", "LUNCH BREAK", "SHAKTI", "KSHAMA", "DL91 FM", "DON'T TRY THIS AT HOME", "SMX"];

export function Hero({ video, poster }: { video: ResolvedMedia; poster: ResolvedMedia }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(10px)"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const devaY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={ref} className="relative h-[140svh]" aria-label="seedhe maut">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        {/* background: real footage when present */}
        {video.src ? (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            src={video.src}
            poster={poster.src ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            aria-label={video.alt}
          />
        ) : poster.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster.src} alt={poster.alt} className="absolute inset-0 h-full w-full object-cover opacity-40" />
        ) : null}
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,transparent,var(--bg))]" />

        {/* giant Devanagari name drifting behind */}
        <motion.p
          style={{ y: devaY }}
          className="font-deva pointer-events-none absolute top-[8%] text-[38vw] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgba(255,59,31,0.35)] sm:text-[28vw]"
          aria-hidden
        >
          सीधे मौत
        </motion.p>

        <motion.div style={{ scale, filter: blur, opacity: fade }} className="relative z-10 px-4 text-center">
          <p className="font-mono text-[10px] tracking-[0.5em] text-[var(--muted)] uppercase sm:text-xs">
            Delhi · DL91 · Encore ABJ × Calm
          </p>
          <h1 className="font-display mt-4 text-[22vw] leading-[0.8] uppercase sm:text-[17vw]">
            Seedhe
            <br />
            <span className="text-[var(--accent)]">Maut</span>
          </h1>
        </motion.div>

        {/* scroll cue */}
        <motion.div style={{ opacity: fade }} className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center">
          <span className="font-mono text-[10px] tracking-[0.4em] text-[var(--muted)]">SCROLL</span>
          <div className="mx-auto mt-2 h-10 w-px animate-pulse bg-[var(--accent)]" />
        </motion.div>

        {/* release ticker */}
        <div className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-white/10 bg-[var(--bg)]/70 py-3 backdrop-blur">
          <div className="marquee flex w-max gap-10 font-display text-lg tracking-wide whitespace-nowrap text-[var(--fg)]/80 sm:text-2xl">
            {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-10" aria-hidden={i >= TICKER.length}>
                {t}
                <span className="text-[var(--accent)]" aria-hidden>
                  ✕
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
