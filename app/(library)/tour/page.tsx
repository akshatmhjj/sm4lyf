import type { Metadata } from "next";
import { Countdown } from "@/components/tour/Countdown";
import { TourLeg } from "@/components/tour/TourLeg";
import { CITIES, LEGS, TICKETS, formatShowDate } from "@/content/tour";

export const metadata: Metadata = {
  title: "Tour",
  description: "seedhe maut on the road: the SMX World Tour, the SMX India tour and Rolling Loud India, on one map.",
};

const TONES: Record<string, string> = { "smx-world": "#c6ff3d", "smx-india": "#ff9a3c" };

export default function TourPage() {
  const [next, ...legs] = LEGS;
  const show = next.shows[0];
  const total = LEGS.reduce((n, l) => n + l.shows.length, 0);
  const cities = new Set(LEGS.flatMap((l) => l.shows.map((s) => s.city))).size;

  return (
    <div className="pb-10">
      <header className="px-4 pt-10 pb-10 sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">ON THE ROAD</p>
        <h1 className="font-display mt-3 text-[20vw] leading-[0.8] uppercase sm:text-[11vw]">
          Tour<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-4 max-w-xl text-[var(--fg)]/70">
          Ten years of seedhe maut, played live: {total} shows in {cities} cities since November 2025, from Jaipur to Paris. Hover a
          city to find it on the map.
        </p>
      </header>

      {/* Next up */}
      <section aria-labelledby="next-title" className="border-y border-[var(--accent)]/40 bg-[var(--accent)]/[0.07] px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">
              NEXT UP · <Countdown date={show.date} />
            </p>
            <h2 id="next-title" className="font-display mt-2 text-5xl leading-[0.9] uppercase sm:text-7xl">
              {next.title}
            </h2>
            <p className="mt-3 max-w-xl text-[var(--fg)]/70">{next.blurb}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-6xl leading-none sm:text-8xl">{formatShowDate(show.date).slice(0, 6).toUpperCase()}</p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.25em] text-[var(--muted)]">
              {CITIES[show.city].name.toUpperCase()} · {show.note?.toUpperCase()}
            </p>
            <a
              href={next.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] underline underline-offset-4 hover:text-[var(--fg)]"
            >
              LINE-UP: {next.source.label.toUpperCase()} ↗
            </a>
          </div>
        </div>
      </section>

      {legs.map((leg) => (
        <section key={leg.id} id={leg.id} aria-labelledby={`${leg.id}-title`} className="scroll-mt-16 border-b border-white/10 px-4 py-14 sm:px-8">
          <p className="font-mono text-[10px] tracking-[0.35em]" style={{ color: TONES[leg.id] }}>
            {leg.kicker.toUpperCase()}
          </p>
          <h2 id={`${leg.id}-title`} className="font-display mt-2 text-5xl leading-[0.9] uppercase sm:text-7xl">
            {leg.title}
          </h2>
          <p className="mt-3 mb-10 max-w-xl text-[var(--fg)]/70">{leg.blurb}</p>
          <TourLeg leg={leg} tone={TONES[leg.id] ?? "var(--accent)"} />
        </section>
      ))}

      <p className="px-4 pt-8 text-sm text-[var(--muted)] sm:px-8">
        Dates come from the official poster and the press, and shows do move. For tickets and the latest, go to{" "}
        <a href={TICKETS} target="_blank" rel="noopener noreferrer" className="text-[var(--fg)] underline underline-offset-4">
          seedhemaut.com ↗
        </a>
      </p>
    </div>
  );
}
