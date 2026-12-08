"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";

type Member = { slug: string; alias: string; name: string; line: string; frame: ReactNode };

/** Chapter 02: the duo together, then Encore ABJ and Calm side by side. Hovering one widens it. */
export function Duo({ members, together }: { members: Member[]; together?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative px-4 py-24 sm:px-12" aria-labelledby="duo-title">
      <p className="font-mono text-xs tracking-[0.4em] text-[var(--accent)]">CHAPTER 02</p>
      <h2 id="duo-title" className="font-display mt-4 text-[12vw] leading-none uppercase sm:text-[7vw]">
        Two voices. <span className="text-[var(--muted)]">One name.</span>
      </h2>

      {together && (
        <motion.div
          initial={{ clipPath: "inset(12% 8% 12% 8%)", opacity: 0.4 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          {together}
        </motion.div>
      )}

      <div className="mt-4 flex flex-col gap-4 md:h-[78svh] md:flex-row">
        {members.map((m, i) => {
          const grow = active === null ? 1 : active === m.slug ? 1.8 : 0.7;
          return (
            <motion.article
              key={m.slug}
              onHoverStart={() => setActive(m.slug)}
              onHoverEnd={() => setActive(null)}
              onFocus={() => setActive(m.slug)}
              onBlur={() => setActive(null)}
              tabIndex={0}
              animate={{ flexGrow: grow }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}
              className="group relative h-[70svh] shrink-0 overflow-hidden md:shrink md:basis-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:h-auto"
              style={{ flexGrow: 1 }}
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">{m.frame}</div>
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-xs tracking-[0.3em] text-[var(--muted)]">0{i + 1} - {m.name}</p>
                <h3 className="font-display mt-2 text-6xl leading-none uppercase sm:text-8xl">{m.alias}</h3>
                <p className="mt-3 max-w-sm text-sm text-[var(--fg)]/75">{m.line}</p>
                <Link
                  href={`/artists/${m.slug}`}
                  className="mt-5 inline-block border border-white/30 px-4 py-2 font-mono text-[10px] tracking-[0.25em] uppercase transition-colors hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                >
                  Full profile →
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
