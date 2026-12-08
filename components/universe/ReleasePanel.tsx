"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { links } from "@/content/catalog";
import { CREDIT_COLOR, CREDIT_LABEL, KIND_LABEL, isProject } from "@/lib/universe";
import { PreviewButton, type PreviewTrack } from "@/components/audio/Player";
import type { UNode } from "./types";

function duration(ms: number | null) {
  if (!ms) return "";
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Side panel (bottom sheet on phones) for one release: art, facts, embed, tracklist with previews. */
export function ReleasePanel({
  node,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  node: UNode;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const tone = CREDIT_COLOR[node.credit];

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    scroller.current?.scrollTo({ top: 0 });
  }, [node.slug]);

  const embedHeight = isProject(node) ? 352 : 152;
  const queue = node.tracks.map((t) => asPreview(t, node)).filter((t): t is PreviewTrack => !!t);

  return (
    <motion.aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="release-title"
      data-lenis-prevent
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 flex max-h-[82svh] flex-col border-t border-white/10 bg-[#0c0a10]/95 backdrop-blur-xl md:top-[var(--panel-top,0px)] md:bottom-0 md:right-0 md:left-auto md:max-h-none md:w-[440px] md:border-t-0 md:border-l"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <span className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)]">
          {String(index + 1).padStart(3, "0")} / {String(total).padStart(3, "0")}
        </span>
        <div className="flex items-center gap-1">
          <PanelButton label="Previous release (←)" onClick={onPrev}>←</PanelButton>
          <PanelButton label="Next release (→)" onClick={onNext}>→</PanelButton>
          <PanelButton label="Close (Esc)" onClick={onClose}>✕</PanelButton>
        </div>
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain">
        <div className="relative overflow-hidden px-5 pt-6 pb-5">
          {node.artwork && (
            <Image src={node.artwork} alt="" fill sizes="440px" className="scale-150 object-cover opacity-25 blur-3xl" aria-hidden />
          )}
          <div className="relative flex gap-4">
            <div
              className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-sm shadow-2xl ring-1 ring-white/10 sm:w-36"
              style={{ background: `color-mix(in srgb, ${tone} 18%, #111)` }}
            >
              {node.artwork ? (
                <Image src={node.artwork} alt={`${node.title} cover art`} fill sizes="144px" className="object-cover" />
              ) : (
                <span className="font-display absolute inset-0 flex items-center justify-center p-2 text-center text-xl uppercase" style={{ color: tone }}>
                  {node.title}
                </span>
              )}
            </div>
            <div className="min-w-0 self-end">
              <p className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: tone }}>
                {KIND_LABEL[node.kind]} · {CREDIT_LABEL[node.credit]}
              </p>
              <h2
                id="release-title"
                ref={heading}
                tabIndex={-1}
                className="font-display mt-1 text-3xl leading-[0.95] uppercase outline-none sm:text-4xl"
              >
                {node.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--fg)]/70">{node.artists}</p>
              <p className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[var(--fg)]/80">
                {node.dateLabel.toUpperCase()}
                {!node.verified && (
                  <span className="border border-amber-300/50 px-1.5 py-0.5 text-[9px] text-amber-200">DATE TBC</span>
                )}
                {node.label && <span className="text-[var(--muted)]">· {node.label}</span>}
              </p>
            </div>
          </div>
          {node.note && <p className="relative mt-4 text-sm leading-relaxed text-[var(--fg)]/75">{node.note}</p>}
          {node.project && node.project !== node.title && (
            <p className="relative mt-2 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">FROM · {node.project.toUpperCase()}</p>
          )}
        </div>

        <div className="px-5">
          {node.spotifyAlbumId ? (
            <iframe
              key={node.spotifyAlbumId}
              title={`${node.title} on Spotify`}
              src={links.spotifyEmbed(node.spotifyAlbumId)}
              height={embedHeight}
              className="w-full rounded-xl border-0"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          ) : node.youtube ? (
            <iframe
              key={node.youtube}
              title={`${node.title} on YouTube`}
              src={links.youtubeEmbed(node.youtube)}
              className="aspect-video w-full rounded-xl border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <p className="rounded-xl border border-dashed border-white/15 p-4 font-mono text-[10px] leading-relaxed tracking-[0.15em] text-[var(--muted)]">
              NO OFFICIAL EMBED FOR THIS ONE - PLAY THE 30-SECOND PREVIEWS BELOW OR OPEN IT ON A STREAMING SERVICE.
            </p>
          )}
        </div>

        {node.tracks.length > 0 && (
          <section className="px-5 pt-6" aria-label="Tracklist">
            <h3 className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">
              {node.tracks.length === 1 ? "THE TRACK" : `TRACKLIST · ${node.tracks.length}`}
            </h3>
            <ol className="mt-2 divide-y divide-white/5">
              {node.tracks.map((t, i) => {
                const preview = asPreview(t, node);
                return (
                  <li key={`${t.title}-${i}`} className="flex items-center gap-3 py-2">
                    {preview ? (
                      <PreviewButton track={preview} queue={queue} size="sm" tone={tone} />
                    ) : (
                      <span className="w-8 shrink-0 text-center font-mono text-[10px] text-[var(--muted)]">{t.n ?? i + 1}</span>
                    )}
                    <div className="min-w-0 flex-1">
                      {t.song ? (
                        <Link href={`/music/${t.song}`} className="block truncate text-sm hover:text-[var(--accent)]">
                          {t.title}
                        </Link>
                      ) : (
                        <p className="truncate text-sm">{t.title}</p>
                      )}
                      {t.artists !== node.artists && <p className="truncate text-xs text-[var(--muted)]">{t.artists}</p>}
                    </div>
                    {t.youtube && (
                      <a
                        href={links.youtube(t.youtube)}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[9px] tracking-[0.2em] text-[var(--muted)] hover:text-[var(--fg)]"
                        aria-label={`${t.title} on YouTube`}
                      >
                        YT
                      </a>
                    )}
                    <span className="font-mono text-[10px] text-[var(--muted)] tabular-nums">{duration(t.durationMs)}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        <div className="flex flex-wrap gap-2 px-5 pt-6">
          {node.spotifyAlbumId && <OutLink href={links.spotifyAlbum(node.spotifyAlbumId)}>Spotify</OutLink>}
          {node.appleId && <OutLink href={links.apple(node.appleId)}>Apple Music</OutLink>}
          {node.youtube && <OutLink href={links.youtube(node.youtube)}>YouTube</OutLink>}
          {isProject(node) && (
            <Link
              href={`/albums/${node.slug}`}
              className="border border-[var(--accent)] px-3 py-2 font-mono text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)]"
            >
              Album page →
            </Link>
          )}
        </div>

        <div className="px-5 pt-6 pb-8">
          <h3 className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">SOURCES</h3>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {node.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-xs text-[var(--fg)]/60 underline decoration-white/20 underline-offset-4 hover:text-[var(--fg)]">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.aside>
  );
}

function asPreview(t: UNode["tracks"][number], node: UNode): PreviewTrack | null {
  if (!t.preview) return null;
  return { src: t.preview, title: t.title, artists: t.artists, artwork: node.artwork, href: t.song ? `/music/${t.song}` : undefined };
}

function PanelButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm text-[var(--fg)]/70 transition-colors hover:bg-white/10 hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      {children}
    </button>
  );
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="border border-white/15 px-3 py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      {children} ↗
    </a>
  );
}
