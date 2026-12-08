import Link from "next/link";

const WAYS = [
  { href: "/start", label: "Start here", note: "Five songs from every era" },
  { href: "/music", label: "Every song", note: "Search the whole catalogue" },
  { href: "/universe", label: "The map", note: "Every release on one timeline" },
  { href: "/", label: "The story", note: "From the very beginning" },
];

/** The 404 itself; the routes decide what goes around it. */
export function NotFoundView() {
  return (
    <div className="relative flex min-h-[80svh] flex-col overflow-hidden px-4 py-6 sm:px-8">

      {/* The number, hollow, behind everything */}
      <p
        aria-hidden
        className="font-display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[48vw] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgba(255,59,31,0.35)] sm:text-[38vw]"
      >
        404
      </p>

      <div className="relative my-auto py-16">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--accent)]">404 · PAGE NOT FOUND</p>
        <h1 className="font-display mt-3 max-w-4xl text-[15vw] leading-[0.85] uppercase sm:text-[8vw]">
          Yeh page toh <span className="text-[var(--accent)]">seedhe maut</span> ho gaya.
        </h1>
        <p className="mt-5 max-w-lg text-[var(--fg)]/70">
          Whatever was here is gone, or never existed. The link might be old or have a typo. Pick a way back in:
        </p>

        <ul className="mt-10 grid max-w-4xl gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS.map((w) => (
            <li key={w.href} className="bg-[var(--bg)]">
              <Link href={w.href} className="group block p-5 transition-colors hover:bg-white/[0.04]">
                <span className="font-display block text-2xl uppercase transition-colors group-hover:text-[var(--accent)]">{w.label} →</span>
                <span className="mt-1 block text-sm text-[var(--muted)]">{w.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
