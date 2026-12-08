"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS: { href: string; label: string; wide?: boolean }[] = [
  { href: "/start", label: "Start", wide: true },
  { href: "/universe", label: "Universe" },
  { href: "/music", label: "Music" },
  { href: "/albums", label: "Albums" },
  { href: "/features", label: "Feat." },
  { href: "/artists", label: "Duo" },
  // Wide-only links have no room on a phone: they live in the footer there.
  { href: "/tour", label: "Tour", wide: true },
  { href: "/merch", label: "Merch", wide: true },
  { href: "/about", label: "About", wide: true },
];

/** Top bar for the library pages: wordmark home, then the three ways in. */
export function SiteNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="Site"
      className="sticky top-0 z-[80] flex items-center justify-between gap-4 border-b border-white/10 bg-[var(--bg)]/80 px-4 py-3 backdrop-blur-xl sm:px-8"
    >
      <Link href="/" className="font-display shrink-0 text-lg leading-none tracking-wide whitespace-nowrap uppercase hover:text-[var(--accent)] sm:text-xl">
        seedhe <span className="text-[var(--accent)]">maut</span>
      </Link>
      <ul className="flex">
        {LINKS.map((l) => {
          const active = path === l.href || path.startsWith(l.href + "/");
          return (
            <li key={l.href} className={l.wide ? "hidden md:block" : undefined}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block px-1.5 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors sm:px-3 sm:tracking-[0.18em] ${
                  active ? "text-[var(--accent)]" : "text-[var(--fg)]/70 hover:text-[var(--fg)]"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
