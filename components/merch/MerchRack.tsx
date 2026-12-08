"use client";

import Image from "next/image";
import { useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { DROPS, formatPrice, productUrl, type DropId, type MerchItem } from "@/content/merch";

/** The rack: pick a drop (or all of them), every piece is a hang-tag card that opens the official store. */
export function MerchRack({ items }: { items: MerchItem[] }) {
  const [drop, setDrop] = useState<DropId | "all">("all");
  const groups = DROPS.map((d) => ({ ...d, items: items.filter((m) => m.drop === d.id) })).filter(
    (g) => g.items.length && (drop === "all" || g.id === drop),
  );

  return (
    <>
      <div className="no-scrollbar sticky top-[57px] z-30 flex gap-2 overflow-x-auto border-y border-white/10 bg-[var(--bg)]/85 px-4 py-3 backdrop-blur-xl sm:px-8">
        <Chip on={drop === "all"} color="var(--accent)" label="ALL" count={items.length} onClick={() => setDrop("all")} />
        {DROPS.map((d) => (
          <Chip
            key={d.id}
            on={drop === d.id}
            color="var(--accent)"
            label={d.label.toUpperCase()}
            count={items.filter((m) => m.drop === d.id).length}
            onClick={() => setDrop(drop === d.id ? "all" : d.id)}
          />
        ))}
      </div>

      {groups.map((g) => (
        <section key={g.id} className="px-4 pt-12 sm:px-8" aria-labelledby={`drop-${g.id}`}>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
            <h2 id={`drop-${g.id}`} className="font-display text-5xl leading-none uppercase sm:text-6xl">
              {g.label}
            </h2>
            <p className="max-w-md text-sm text-[var(--fg)]/60">{g.blurb}</p>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {g.items.map((m) => (
              <li key={m.handle}>
                <a
                  href={productUrl(m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {/* The tag: the store's own off-white product shot, with a punched hole and the code. */}
                  <div className="relative aspect-square overflow-hidden bg-[#f2f0ec] transition-transform duration-500 group-hover:-translate-y-1 group-hover:-rotate-1">
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className={`object-contain p-[6%] transition-transform duration-700 group-hover:scale-105 ${m.soldOut ? "opacity-45 grayscale" : ""}`}
                    />
                    <span className="absolute top-3 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[var(--bg)]" aria-hidden />
                    {m.sku && (
                      <span className="absolute top-2.5 left-3 font-mono text-[9px] tracking-[0.15em] text-black/45">{m.sku}</span>
                    )}
                    {m.soldOut && (
                      <span className="font-display absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 border-2 border-[var(--accent)] px-3 py-1 text-lg tracking-wider whitespace-nowrap text-[var(--accent)] uppercase sm:text-2xl">
                        Sold out
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <p className="min-w-0 text-sm leading-snug group-hover:text-[var(--accent)]">{m.name}</p>
                    <p className="shrink-0 font-mono text-xs tabular-nums text-[var(--fg)]/80">{formatPrice(m.price)}</p>
                  </div>
                  <p className="mt-1 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)] group-hover:text-[var(--fg)]">
                    {m.soldOut ? "SEE IT ON MAAL ↗" : "BUY ON MAAL ↗"}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
