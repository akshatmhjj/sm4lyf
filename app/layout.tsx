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

export const metadata: Metadata = {
  title: { default: "The Nation Station — a seedhe maut fan site", template: "%s · The Nation Station" },
  description: "Encore ABJ × Calm. Every era, every song, every feature — a fan-made home for seedhe maut and the SM Nation.",
  applicationName: "The Nation Station",
  openGraph: { siteName: "The Nation Station", type: "website" },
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
