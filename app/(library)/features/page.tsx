import type { Metadata } from "next";
import { FeatureIndex } from "@/components/music/FeatureIndex";
import { featureSongs, hosts } from "@/content/features";

export const metadata: Metadata = {
  title: "Features",
  description: "Every guest verse from seedhe maut, Encore ABJ and Calm on other artists' songs, grouped by artist, with previews.",
};

export default function FeaturesPage() {
  const years = featureSongs.map((f) => f.year).sort();
  return (
    <div className="pb-10">
      <header className="px-4 pt-10 pb-10 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">GUEST VERSES</p>
        <h1 className="font-display mt-3 text-[20vw] leading-[0.8] uppercase sm:text-[11vw]">
          Features<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-4 max-w-xl text-[var(--fg)]/70">
          {featureSongs.length} songs on other artists&apos; tracks, with {hosts.length} different artists, {years[0]} → {years.at(-1)}. The
          duo together, and Encore ABJ and Calm on their own.
        </p>
      </header>
      <FeatureIndex hosts={hosts} />
    </div>
  );
}
