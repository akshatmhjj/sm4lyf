import { SiteNav } from "@/components/ui/SiteNav";

/** Music and album pages share a nav bar and the fan-site footer. */
export default function LibraryLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main id="main" className="min-h-svh">
        {children}
      </main>
      <footer className="border-t border-white/10 px-4 py-8 pb-24 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] sm:px-8">
        A FAN-BUILT TRIBUTE. NOT AFFILIATED WITH SEEDHE MAUT, AZADI RECORDS OR DL91 ERA. AUDIO IS OFFICIAL EMBEDS AND 30-SECOND
        PREVIEWS ONLY.
      </footer>
    </>
  );
}
