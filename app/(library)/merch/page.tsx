import type { Metadata } from "next";
import { MerchRack } from "@/components/merch/MerchRack";
import { LISTED_ON, STORE, merch } from "@/content/merch";

export const metadata: Metadata = {
  title: "Merch",
  description: "Official seedhe maut merch from MAAL, their own store: SMX tour tees, vinyl, the SMFC football line and more. Every piece links to the official store.",
};

export default function MerchPage() {
  return (
    <div className="pb-16">
      <header className="px-4 pt-10 pb-10 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">OFFICIAL MERCH · STRAIGHT FROM THE SOURCE</p>
        <h1 className="font-display mt-3 text-[24vw] leading-[0.8] uppercase sm:text-[12vw]">
          Maal<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-4 max-w-xl text-[var(--fg)]/70">
          Everything from MAAL, seedhe maut&apos;s own store, in one rack. We don&apos;t sell anything here: tap a piece and it opens on the
          official store and you buy straight from them.
        </p>
        <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
          {merch.length} PIECES · PRICES AND STOCK AS LISTED ON {LISTED_ON.toUpperCase()} — CHECK{" "}
          <a href={STORE} target="_blank" rel="noopener noreferrer" className="text-[var(--fg)] underline-offset-4 hover:underline">
            MAAL.SEEDHEMAUT.COM ↗
          </a>{" "}
          FOR THE LATEST
        </p>
      </header>
      <MerchRack items={merch} />
    </div>
  );
}
