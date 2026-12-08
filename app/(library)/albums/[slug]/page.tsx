import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/music/DetailSkeleton";
import { PlayAllButton, PreviewButton, type PreviewTrack } from "@/components/audio/Player";
import { ShareButton } from "@/components/ui/ShareButton";
import { catalog, formatDate, links } from "@/content/catalog";
import { albumBySlug, albums, fmtDuration, songFor, totalDuration } from "@/content/music";
import { CREDIT_LABEL, KIND_LABEL } from "@/lib/universe";

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/albums/[slug]">): Promise<Metadata> {
  const a = albumBySlug.get((await params).slug);
  if (!a) return { title: "Page not found" };
  return {
    title: `${a.title} - ${a.artists}`,
    description: `${KIND_LABEL[a.kind]}, ${formatDate(a)}. ${a.tracks.length} tracks. ${a.hook}`.trim(),
  };
}

export default function AlbumPage({ params }: PageProps<"/albums/[slug]">) {
  // The URL-specific part streams in behind a matching skeleton, so every link shares one instant shell.
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Album params={params} />
    </Suspense>
  );
}

async function Album({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = albumBySlug.get(slug);
  if (!a) notFound();

  const i = albums.findIndex((x) => x.slug === a.slug);
  const prev = albums[i - 1];
  const next = albums[i + 1];
  const ink = a.tone.ink;
  const videos = catalog.videos.filter((v) => v.release === a.slug);

  const rows = a.tracks.map((t) => {
    const song = songFor(t, a);
    const preview: PreviewTrack | null = t.preview
      ? { src: t.preview, title: t.title, artists: t.artists, artwork: a.artwork, href: song ? `/music/${song.slug}` : undefined }
      : null;
    return { t, song, preview };
  });
  const queue = rows.map((r) => r.preview).filter((p): p is PreviewTrack => !!p);

  return (
    // The whole page takes on the album's colours: every accent, hover and selection uses its ink.
    <article
      className="album-page"
      style={{ "--accent": ink, background: `linear-gradient(180deg, ${a.tone.bg} 0, ${a.tone.bg} 40%, var(--bg) 100%)` } as React.CSSProperties}
    >
      {/* ---------- hero ---------- */}
      <header className="relative overflow-hidden" style={{ background: a.tone.bg }}>
        {a.artwork && (
          <Image src={a.artwork} alt="" fill priority sizes="100vw" className="scale-125 object-cover opacity-30 blur-3xl" aria-hidden />
        )}
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 0%, transparent 55%, ${a.tone.bg} 100%)` }} aria-hidden />
        <div className="relative grid gap-8 px-4 pt-10 pb-12 sm:px-8 md:grid-cols-[minmax(0,420px)_1fr] md:items-end md:gap-12 md:pt-16">
          <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-sm" style={{ boxShadow: `0 40px 120px -30px ${ink}88` }}>
            {a.artwork ? (
              <Image src={a.artwork} alt={`${a.title} cover art`} fill priority sizes="(min-width: 768px) 420px, 100vw" className="object-cover" />
            ) : (
              <div className="font-display flex h-full items-center justify-center text-6xl uppercase" style={{ color: ink }}>
                {a.title}
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: ink }}>
              {KIND_LABEL[a.kind]} · {CREDIT_LABEL[a.credit]} · {a.date.slice(0, 4)}
            </p>
            <h1 className="font-display mt-3 text-[17vw] leading-[0.82] break-words uppercase md:text-[7.5vw]">{a.title}</h1>
            {a.romanized && <p className="font-display mt-2 text-2xl text-[var(--fg)]/50 uppercase">{a.romanized}</p>}
            {a.hook && <p className="mt-5 max-w-xl text-lg text-[var(--fg)]/80">{a.hook}</p>}
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10px] tracking-[0.2em] text-[var(--fg)]/70 uppercase">
              <Fact label="Artists" value={a.artists} />
              <Fact label="Released" value={formatDate(a)} />
              {a.label && <Fact label="Label" value={a.label} />}
              <Fact label="Length" value={[`${a.tracks.length} tracks`, totalDuration(a.tracks)].filter(Boolean).join(" · ")} />
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PlayAllButton queue={queue} tone={ink} />
              {a.spotifyAlbumId && <Out href={links.spotifyAlbum(a.spotifyAlbumId)}>Spotify</Out>}
              {a.appleId && <Out href={links.apple(a.appleId)}>Apple Music</Out>}
              {a.youtube && <Out href={links.youtube(a.youtube)}>YouTube</Out>}
              <ShareButton title={`${a.title} - ${a.artists}`} text={`${a.title} by ${a.artists}, on Seedhe Made`} />
              <Link href={`/universe#${a.slug}`} className="px-3 py-3 font-mono text-[10px] tracking-[0.2em] uppercase underline decoration-white/25 underline-offset-4 hover:text-[var(--accent)]">
                See it on the map
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- body ---------- */}
      <div className="grid grid-cols-1 gap-12 px-4 *:min-w-0 pt-6 sm:px-8 lg:grid-cols-[1fr_400px]">
        <section aria-labelledby="tracklist">
          <h2 id="tracklist" className="font-mono text-[10px] tracking-[0.3em]" style={{ color: ink }}>
            TRACKLIST
          </h2>
          <ol className="mt-3 border-t" style={{ borderColor: `${ink}55` }}>
            {rows.map(({ t, song, preview }, n) => (
              <li key={`${t.title}-${n}`} className="group flex items-center gap-4 border-b border-white/[0.07] py-3 transition-colors hover:bg-white/[0.02]">
                <span className="w-6 shrink-0 text-right font-mono text-xs text-[var(--muted)] tabular-nums transition-colors group-hover:text-[var(--accent)]">
                  {t.n ?? n + 1}
                </span>
                {preview ? <PreviewButton track={preview} queue={queue} size="sm" tone={ink} /> : <span className="w-8" />}
                <div className="min-w-0 flex-1">
                  {song ? (
                    <Link href={`/music/${song.slug}`} className="block truncate text-base transition-colors hover:text-[var(--accent)]">
                      {t.title}
                    </Link>
                  ) : (
                    <p className="truncate">{t.title}</p>
                  )}
                  {t.artists !== a.artists && <p className="truncate text-xs text-[var(--muted)]">{t.artists}</p>}
                </div>
                {t.youtube && (
                  <a
                    href={links.youtube(t.youtube)}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden font-mono text-[9px] tracking-[0.2em] text-[var(--muted)] hover:text-[var(--fg)] sm:block"
                    aria-label={`${t.title} on YouTube`}
                  >
                    VIDEO ↗
                  </a>
                )}
                <span className="w-10 shrink-0 text-right font-mono text-xs text-[var(--muted)] tabular-nums">{fmtDuration(t.durationMs)}</span>
              </li>
            ))}
          </ol>
          {a.note && a.note !== a.hook && <p className="mt-6 max-w-2xl text-sm text-[var(--fg)]/65">{a.note}</p>}
          <p className="mt-6 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">
            SOURCES ·{" "}
            {a.sources.map((s, k) => (
              <span key={s.url}>
                {k > 0 && " · "}
                <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-4 hover:text-[var(--fg)]">
                  {s.label.toUpperCase()}
                </a>
              </span>
            ))}
          </p>
        </section>

        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          {a.spotifyAlbumId ? (
            <iframe
              title={`${a.title} on Spotify`}
              src={links.spotifyEmbed(a.spotifyAlbumId)}
              height={452}
              className="w-full rounded-xl border-0"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          ) : (
            <p className="border border-dashed border-white/15 p-4 font-mono text-[10px] leading-relaxed tracking-[0.15em] text-[var(--muted)]">
              NO SPOTIFY EMBED FOR THIS ONE - USE THE PREVIEWS OR OPEN IT ON APPLE MUSIC.
            </p>
          )}
          {videos.length > 0 && (
            <div>
              <h2 className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">WATCH</h2>
              {videos.map((v) => (
                <iframe
                  key={v.id}
                  title={v.title}
                  src={links.youtubeEmbed(v.id)}
                  className="mt-3 aspect-video w-full rounded-xl border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ))}
            </div>
          )}
        </aside>
      </div>

      {/* ---------- prev / next ---------- */}
      <nav aria-label="More albums" className="mt-20 grid grid-cols-2 border-t border-white/10">
        {[prev, next].map((x, k) =>
          x ? (
            <Link
              key={x.slug}
              href={`/albums/${x.slug}`}
              className={`group flex items-center gap-4 p-4 transition-colors sm:p-8 ${k === 1 ? "flex-row-reverse border-l border-white/10 text-right" : ""}`}
              style={{ "--next": x.tone.ink, "--next-bg": x.tone.bg } as React.CSSProperties}
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden sm:h-24 sm:w-24">
                {x.artwork && <Image src={x.artwork} alt="" fill sizes="96px" className="object-cover" />}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[9px] tracking-[0.3em] text-[var(--muted)]">{k === 0 ? "← PREVIOUS" : "NEXT →"}</p>
                <p className="font-display truncate text-2xl uppercase transition-colors group-hover:text-[var(--next)] sm:text-4xl">{x.title}</p>
                <p className="font-mono text-[10px] text-[var(--muted)]">{x.date.slice(0, 4)}</p>
              </div>
            </Link>
          ) : (
            <span key={k} className={k === 1 ? "border-l border-white/10" : ""} />
          )
        )}
      </nav>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[var(--muted)]">{label}</dt>
      <dd className="mt-1 text-[var(--fg)] normal-case">{value}</dd>
    </div>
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
