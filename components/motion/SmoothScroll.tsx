"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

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

  useEffect(() => {
    if (!SMOOTH.has(path)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [path]);

  return <>{children}</>;
}
