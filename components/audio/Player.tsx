"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

/** One official 30-second Apple preview. */
export type PreviewTrack = {
  src: string;
  title: string;
  artists: string;
  artwork?: string | null;
  /** Where the "now playing" bar links to. */
  href?: string;
};

type Ctx = {
  current: PreviewTrack | null;
  isPlaying: (src: string | null | undefined) => boolean;
  /** Plays a preview, or stops it if it's the one already playing. Pass a queue to keep going after it ends. */
  toggle: (track: PreviewTrack, queue?: PreviewTrack[]) => void;
  stop: () => void;
};

const PlayerContext = createContext<Ctx | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}

/** Site-wide preview player: one <audio>, a queue, and a now-playing bar that survives page changes. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const queue = useRef<PreviewTrack[]>([]);
  const [current, setCurrent] = useState<PreviewTrack | null>(null);
  const [progress, setProgress] = useState(0);

  const start = useCallback((t: PreviewTrack) => {
    const a = audio.current;
    if (!a) return;
    a.src = t.src;
    setProgress(0);
    setCurrent(t);
    a.play().catch(() => setCurrent(null));
  }, []);

  const stop = useCallback(() => {
    audio.current?.pause();
    queue.current = [];
    setCurrent(null);
  }, []);

  const toggle = useCallback(
    (t: PreviewTrack, q?: PreviewTrack[]) => {
      if (current?.src === t.src) return stop();
      queue.current = q ? q.slice(q.findIndex((x) => x.src === t.src) + 1) : [];
      start(t);
    },
    [current, start, stop]
  );

  const next = useCallback(() => {
    const n = queue.current.shift();
    if (n) start(n);
    else setCurrent(null);
  }, [start]);

  const value = useMemo<Ctx>(
    () => ({ current, isPlaying: (src) => !!src && current?.src === src, toggle, stop }),
    [current, toggle, stop]
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {current && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
            className="fixed bottom-3 left-3 z-[95] w-[min(360px,calc(100vw-24px))] overflow-hidden border border-white/10 bg-[#0c0a10]/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 p-2 pr-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden bg-white/5">
                {current.artwork && <Image src={current.artwork} alt="" fill sizes="44px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                {current.href ? (
                  <Link href={current.href} className="block truncate text-sm hover:text-[var(--accent)]">
                    {current.title}
                  </Link>
                ) : (
                  <p className="truncate text-sm">{current.title}</p>
                )}
                <p className="truncate font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]">
                  {current.artists} · 30s PREVIEW
                </p>
              </div>
              <span className="eq flex h-4 items-end gap-[2px] text-[var(--accent)]" aria-hidden>
                <i style={{ height: "100%" }} />
                <i style={{ height: "100%" }} />
                <i style={{ height: "100%" }} />
              </span>
              <button
                type="button"
                onClick={stop}
                aria-label="Stop preview"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-xs hover:bg-white/10 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                ■
              </button>
            </div>
            <div className="h-0.5 bg-white/10">
              <div className="h-full bg-[var(--accent)]" style={{ width: `${progress * 100}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <audio
        ref={audio}
        preload="none"
        onEnded={next}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setProgress(a.currentTime / a.duration);
        }}
      />
    </PlayerContext.Provider>
  );
}

/** "Play previews" for a whole tracklist: starts at the first track and keeps going. */
export function PlayAllButton({ queue, tone = "var(--accent)" }: { queue: PreviewTrack[]; tone?: string }) {
  const { current, toggle, stop } = usePlayer();
  if (!queue.length) return null;
  const on = !!current && queue.some((t) => t.src === current.src);
  return (
    <button
      type="button"
      onClick={() => (on ? stop() : toggle(queue[0], queue))}
      aria-pressed={on}
      className="font-display flex cursor-pointer items-center gap-3 px-6 py-3 text-lg tracking-wide text-[#07060a] uppercase transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fg)] active:scale-[0.98]"
      style={{ background: tone }}
    >
      <span aria-hidden>{on ? "■" : "▶"}</span>
      {on ? "Stop previews" : "Play previews"}
    </button>
  );
}

/** Round play/stop button for one preview. */
export function PreviewButton({
  track,
  queue,
  size = "md",
  tone,
  className = "",
}: {
  track: PreviewTrack | null;
  queue?: PreviewTrack[];
  size?: "sm" | "md" | "lg";
  tone?: string;
  className?: string;
}) {
  const { isPlaying, toggle } = usePlayer();
  if (!track) return null;
  const on = isPlaying(track.src);
  const dim = size === "lg" ? "h-16 w-16 text-lg" : size === "sm" ? "h-8 w-8 text-[10px]" : "h-10 w-10 text-xs";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(track, queue);
      }}
      aria-label={`${on ? "Stop" : "Play"} 30-second preview of ${track.title}`}
      aria-pressed={on}
      className={`flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${dim} ${className}`}
      style={
        on
          ? { background: tone ?? "var(--accent)", borderColor: tone ?? "var(--accent)", color: "#07060a" }
          : { borderColor: "rgba(244,241,234,0.25)" }
      }
    >
      {on ? "■" : "▶"}
    </button>
  );
}
