import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/music/DetailSkeleton";
import { PreviewButton } from "@/components/audio/Player";
import { ShareButton } from "@/components/ui/ShareButton";
import { bySlug, formatDate, links } from "@/content/catalog";
import { albumBySlug, fmtDuration, songBySlug, songs } from "@/content/music";
import { CREDIT_COLOR, CREDIT_LABEL, KIND_LABEL } from "@/lib/universe";

export function generateStaticParams() {
  return songs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/music/[slug]">): Promise<Metadata> {
  const s = songBySlug.get((await params).slug);
  if (!s) return { title: "Page not found" };
  return {
    title: `${s.title} - ${s.artists}`,
    description: `${s.title} by ${s.artists}, released ${formatDate(s)}. Listen to a preview and find every release it's on.`,
  };
}

export default function SongPage({ params }: PageProps<"/music/[slug]">) {
  // The URL-specific part streams in behind a matching skeleton, so every link shares one instant shell.
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Song params={params} />
    </Suspense>
  );
}

async function Song({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = songBySlug.get(slug);
  if (!s) notFound();

  const tone = albumBySlug.get(s.appearances.find((a) => a.isAlbum)?.release ?? "")?.tone.ink ?? CREDIT_COLOR[s.credit];
  const first = bySlug.get(s.appearances[0].release)!;
  const i = songs.indexOf(s);
  const prev = songs[i - 1];
  const next = songs[i + 1];
  // Songs released closest in time, for "around the same time".
  const near = songs
    .filter((x) => x !== s)
    .map((x) => ({ x, d: Math.abs(Date.parse(x.date) - Date.parse(s.date)) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 6)
    .map((n) => n.x)
    .sort((a, b) => a.date.localeCompare(b.date));

  const preview = s.preview ? { src: s.preview, title: s.title, artists: s.artists, artwork: s.artwork, href: `/music/${s.slug}` } : null;

  return (
    <article>
      <header className="relative overflow-hidden">
        {s.artwork && <Image src={s.artwork} alt="" fill priority sizes="100vw" className="scale-125 object-cover opacity-25 blur-3xl" aria-hidden />}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg)]" aria-hidden />
        <div className="relative grid gap-8 px-4 pt-10 pb-10 sm:px-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-end md:gap-12 md:pt-16">
          <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-sm bg-white/5" style={{ boxShadow: `0 40px 120px -30px ${tone}88` }}>
            {s.artwork ? (
              <Image src={s.artwork} alt={`${s.appearances[0].releaseTitle} cover art`} fill priority sizes="320px" className="object-cover" />
            ) : (
              <div className="font-display flex h-full items-center justify-center p-6 text-center text-4xl uppercase" style={{ color: tone }}>
                {s.title}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: tone }}>
              {s.feature ? "Feature" : "Song"} ·{" "}
              {s.credit === "encore" || s.credit === "calm" ? (
                <Link href={`/artists/${s.credit}`} className="underline-offset-4 hover:underline">
                  {CREDIT_LABEL[s.credit]}
                </Link>
              ) : (
                CREDIT_LABEL[s.credit]
              )}
            </p>
            <h1 className="font-display mt-3 text-[14vw] leading-[0.85] break-words uppercase md:text-[6.5vw]">{s.title}</h1>
            <p className="mt-4 text-lg text-[var(--fg)]/80">{s.artists}</p>
            <p className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[var(--fg)]/70 uppercase">
              {formatDate(s)}
              {s.durationMs && <span>· {fmtDuration(s.durationMs)}</span>}
              {!s.verified && <span className="border border-amber-300/50 px-1.5 py-0.5 text-[9px] text-amber-200">DATE TBC</span>}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {preview && (
                <div className="flex items-center gap-3">
                  <PreviewButton track={preview} size="lg" tone={tone} />
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)]">30S PREVIEW</span>
                </div>
              )}
              {s.appleTrackId && <Out href={`https://music.apple.com/in/song/${s.appleTrackId}`}>Apple Music</Out>}
              {s.youtube && <Out href={links.youtube(s.youtube)}>YouTube</Out>}
              <ShareButton title={`${s.title} - ${s.artists}`} text={`${s.title} by ${s.artists}, on Seedhe Made`} />
              <Link
                href={`/universe#${first.slug}`}
                className="px-2 py-3 font-mono text-[10px] tracking-[0.2em] uppercase underline decoration-white/25 underline-offset-4 hover:text-[var(--accent)]"
              >
                See it on the map
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-12 px-4 *:min-w-0 pt-4 sm:px-8 lg:grid-cols-[1fr_1fr]">
        <section aria-labelledby="listen">
          <h2 id="listen" className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">
            LISTEN
          </h2>
          <div className="mt-3 space-y-4">
            {s.youtube && (
              <iframe
                title={`${s.title} on YouTube`}
                src={links.youtubeEmbed(s.youtube)}
                className="aspect-video w-full rounded-xl border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
            {s.spotifyAlbumId && (
              <iframe
                title={`${s.title} on Spotify`}
                src={links.spotifyEmbed(s.spotifyAlbumId)}
                height={152}
                className="w-full rounded-xl border-0"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              />
            )}
            {!s.youtube && !s.spotifyAlbumId && (
              <p className="border border-dashed border-white/15 p-4 font-mono text-[10px] leading-relaxed tracking-[0.15em] text-[var(--muted)]">
                NO OFFICIAL EMBED FOR THIS SONG ON ITS OWN - PLAY THE PREVIEW, OR OPEN THE RELEASE IT&apos;S ON BELOW.
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="appears">
          <h2 id="appears" className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">
            {s.appearances.length > 1 ? `APPEARS ON ${s.appearances.length} RELEASES` : "RELEASED ON"}
          </h2>
          <ul className="mt-3 space-y-2">
            {s.appearances.map((a) => (
              <li key={a.release}>
                <Link
                  href={a.isAlbum ? `/albums/${a.release}` : `/universe#${a.release}`}
                  className="group flex items-center gap-4 border border-white/10 p-3 transition-colors hover:border-white/30 hover:bg-white/[0.03]"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-white/5">
                    {a.artwork && <Image src={a.artwork} alt="" fill sizes="64px" className="object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display truncate text-2xl uppercase group-hover:text-[var(--accent)]">{a.releaseTitle}</p>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
                      {KIND_LABEL[a.kind]} · {a.date.slice(0, 4)}
                      {a.n && a.isAlbum ? ` · TRACK ${a.n}` : ""}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--muted)] group-hover:text-[var(--fg)]">→</span>
                </Link>
              </li>
            ))}
          </ul>
          {first.note && <p className="mt-4 text-sm text-[var(--fg)]/65">{first.note}</p>}
        </section>
      </div>

      <section aria-labelledby="near" className="mt-16 px-4 sm:px-8">
        <h2 id="near" className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">
          AROUND THE SAME TIME
        </h2>
        <ul className="no-scrollbar mt-4 flex gap-4 overflow-x-auto pb-2">
          {near.map((x) => (
            <li key={x.slug} className="w-36 shrink-0 sm:w-44">
              <Link href={`/music/${x.slug}`} className="group block">
                <div className="relative aspect-square overflow-hidden bg-white/5">
                  {x.artwork && (
                    <Image src={x.artwork} alt="" fill sizes="176px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
                <p className="mt-2 truncate text-sm group-hover:text-[var(--accent)]">{x.title}</p>
                <p className="truncate font-mono text-[10px] text-[var(--muted)]">
                  {x.artists} · {x.date.slice(0, 4)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="More songs" className="mt-16 grid grid-cols-2 border-t border-white/10">
        {[prev, next].map((x, k) =>
          x ? (
            <Link
              key={x.slug}
              href={`/music/${x.slug}`}
              className={`group p-4 transition-colors hover:bg-white/[0.03] sm:p-8 ${k === 1 ? "border-l border-white/10 text-right" : ""}`}
            >
              <p className="font-mono text-[9px] tracking-[0.3em] text-[var(--muted)]">{k === 0 ? "← EARLIER" : "LATER →"}</p>
              <p className="font-display truncate text-2xl uppercase group-hover:text-[var(--accent)] sm:text-4xl">{x.title}</p>
              <p className="truncate font-mono text-[10px] text-[var(--muted)]">{x.artists}</p>
            </Link>
          ) : (
            <span key={k} className={k === 1 ? "border-l border-white/10" : ""} />
          )
        )}
      </nav>
    </article>
  );
}

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="border border-white/20 px-4 py-3 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors hover:border-[var(--fg)]"
    >
      {children} ↗
    </a>
  );
}
