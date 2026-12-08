import Link from "next/link";
import { SiteNav } from "@/components/ui/SiteNav";

const FOOTER_LINKS = [
  { href: "/", label: "Story" },
  { href: "/start", label: "Start here" },
  { href: "/universe", label: "Universe" },
  { href: "/music", label: "Music" },
  { href: "/albums", label: "Albums" },
  { href: "/features", label: "Features" },
  { href: "/artists", label: "Duo" },
  { href: "/tour", label: "Tour" },
  { href: "/merch", label: "Merch" },
  { href: "/about", label: "About" },
];

/** Music and album pages share a nav bar and the fan-site footer. */
export default function LibraryLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main id="main" className="min-h-svh">
        {children}
      </main>
      <footer className="border-t border-white/10 px-4 py-8 pb-24 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] sm:px-8">
        <nav aria-label="Footer" className="mb-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="uppercase hover:text-[var(--fg)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="text-[var(--fg)]">SEEDHE MADE ⚔️</span> - A FAN-BUILT TRIBUTE. NOT AFFILIATED WITH SEEDHE MAUT, AZADI RECORDS OR DL91 ERA. AUDIO IS OFFICIAL EMBEDS AND 30-SECOND
        PREVIEWS ONLY.
      </footer>
    </>
  );
}
