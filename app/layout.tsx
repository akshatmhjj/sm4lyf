import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { PlayerProvider } from "@/components/audio/Player";
import { Loader } from "@/components/intro/Loader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { resolveMedia } from "@/lib/media";
import "./globals.css";

const display = Anton({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const deva = Noto_Sans_Devanagari({ variable: "--font-deva", weight: ["800", "900"], subsets: ["devanagari"] });

/** Where the site lives, for absolute links in previews. Vercel fills this in itself when unset. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: { default: "Seedhe Made - a seedhe maut fan site", template: "%s · Seedhe Made" },
  description: "Encore ABJ × Calm. Every era, every song, every feature - a fan-made home for seedhe maut and the SM Nation.",
  applicationName: "Seedhe Made",
  openGraph: { siteName: "Seedhe Made", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const logo = resolveMedia("logo");
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${deva.variable} antialiased`}>
      <body className="grain">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-[var(--accent)] focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Loader logoSrc={logo.src} />
        <PlayerProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </PlayerProvider>
      </body>
    </html>
  );
}
