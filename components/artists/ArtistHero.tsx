"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type Props = {
  index: number;
  alias: string;
  name: string;
  marquee: string;
  roles: string[];
  photo: string;
  color: string;
};

/**
 * Full-height opener: the alias runs behind the portrait in two outlined bands going
 * opposite ways; the portrait wipes in, then drifts up slower than the page as you scroll.
 */
export function ArtistHero({ index, alias, name, marquee, roles, photo, color }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-30%"]);
  const run = `${marquee} · `.repeat(6);

  return (
    <header
      ref={ref}
      className="relative isolate flex min-h-[calc(100svh-56px)] items-end overflow-hidden"
      style={{ background: `radial-gradient(ellipse 70% 60% at 70% 40%, ${color}2e, transparent 70%), var(--bg)` }}
    >
      {/* Two outlined bands of the alias, running opposite ways behind everything. */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex flex-col justify-center gap-2 select-none" aria-hidden>
        {[0, 1].map((row) => (
          <div key={row} className="overflow-hidden whitespace-nowrap">
            <div
              className="marquee font-display inline-block text-[28vw] leading-[0.85] text-transparent sm:text-[16vw]"
              style={{
                WebkitTextStroke: `1px ${row ? "rgba(244,241,234,0.12)" : color + "55"}`,
                animationDuration: row ? "60s" : "45s",
                animationDirection: row ? "reverse" : "normal",
              }}
            >
              {run}
              {run}
            </div>
          </div>
        ))}
      </div>

      <div className="grid w-full grid-cols-1 items-end gap-8 px-4 pt-10 pb-10 sm:px-8 md:grid-cols-[1fr_auto] md:pb-16 *:min-w-0">
        <motion.div style={{ y: textY }} className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono text-[10px] tracking-[0.35em]"
            style={{ color }}
          >
            0{index} - HALF OF SEEDHE MAUT
          </motion.p>
          <h1 className="font-display mt-3 overflow-hidden text-[19vw] leading-[0.82] uppercase sm:text-[11vw]">
            <motion.span
              className="block"
              initial={{ y: reduced ? 0 : "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              {alias}
            </motion.span>
          </h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <span className="mr-2 text-lg text-[var(--fg)]/80">{name}</span>
            {roles.map((r) => (
              <span key={r} className="border px-2 py-1 font-mono text-[10px] tracking-[0.2em] uppercase" style={{ borderColor: color + "88", color }}>
                {r}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: photoY }} className="order-1 justify-self-center md:order-2 md:justify-self-end">
          <motion.div
            initial={{ clipPath: reduced ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-[min(78vw,440px)]"
            style={{ boxShadow: `14px 14px 0 ${color}` }}
          >
            <Image src={photo} alt={`${alias} (${name})`} fill priority sizes="(min-width: 768px) 440px, 78vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
