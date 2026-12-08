"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const SEEN_KEY = "sm-loader-seen";
const LETTERS = "SEEDHE MAUT".split("");

/**
 * Page loader: the Devanagari name draws in, the wordmark slams in letter by
 * letter, a counter runs to 100 and the screen splits open. When the real logo
 * exists at /media/logo.svg it replaces the typographic wordmark.
 * Shown once per browser session.
 */
export function Loader({ logoSrc }: { logoSrc: string | null }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    // setTimeout, not requestAnimationFrame: rAF is paused in background tabs,
    // which would leave the loader covering the page.
    if (seen || reduce) {
      const id = setTimeout(() => setShow(false), 0);
      return () => clearTimeout(id);
    }
    document.documentElement.style.overflow = "hidden";
    const total = 2400;
    const finish = () => {
      setCount(100);
      setShow(false);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
    };
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(finish, total + 250);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [reduce]);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          exit={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          aria-label="Loading"
          role="status"
        >
          {/* split curtain */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[var(--bg)]"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--bg)]"
            exit={{ y: "100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative z-10 flex flex-col items-center px-4"
            exit={{ opacity: 0, scale: 1.15, filter: "blur(8px)" }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="font-deva text-[var(--accent)] text-3xl leading-[1.5] sm:text-5xl"
              // The wipe reaches past the line box so the matras above (ी, े) aren't cut off.
              initial={{ clipPath: "inset(-0.5em 100% -0.5em 0)" }}
              animate={{ clipPath: "inset(-0.5em 0% -0.5em 0)" }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              सीधे मौत
            </motion.p>

            {logoSrc ? (
              <motion.img
                src={logoSrc}
                alt="seedhe maut"
                className="mt-6 h-24 w-auto sm:h-36"
                initial={{ opacity: 0, scale: 1.6, filter: "blur(12px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.6, duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
              />
            ) : (
              <h2 className="font-display mt-4 flex text-[15vw] leading-none sm:text-[9vw]">
                {LETTERS.map((ch, i) => (
                  <motion.span
                    key={i}
                    className={ch === " " ? "w-[0.3em]" : ""}
                    initial={{ y: "110%", opacity: 0, rotate: i % 2 ? 8 : -8 }}
                    animate={{ y: "0%", opacity: 1, rotate: 0 }}
                    transition={{ delay: 0.5 + i * 0.06, duration: 0.45, ease: [0.2, 0.9, 0.2, 1] }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </h2>
            )}

            <motion.div
              className="mt-6 h-[3px] w-[60vw] max-w-md origin-left bg-[var(--accent)]"
              style={{ scaleX: count / 100 }}
            />
            <div className="mt-3 flex w-[60vw] max-w-md justify-between font-mono text-xs tracking-widest text-[var(--muted)]">
              <span>DL91</span>
              <span>{String(count).padStart(3, "0")}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
