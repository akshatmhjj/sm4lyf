"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Routes that get Lenis smooth scroll: only the cinematic intro, whose pinned GSAP chapters are tuned for it. */
const SMOOTH = new Set(["/"]);

/**
 * Lenis smooth scroll on the intro (driven by GSAP's ticker so ScrollTrigger stays in
 * sync), native scrolling everywhere else, and a fresh start at the top of every page
 * you open from a link. Back/forward keeps the browser's own scroll restore.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // New page from a link → top. (Hash links like /universe#bayaan handle their own position.)
  useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [path]);

  // Lenis and GSAP are loaded only when the intro needs them, so other pages never download them.
  useEffect(() => {
    if (!SMOOTH.has(path)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      cleanup = () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [path]);

  return <>{children}</>;
}
