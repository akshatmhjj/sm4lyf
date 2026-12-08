import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArtistHero } from "@/components/artists/ArtistHero";
import { PlayAllButton, PreviewButton, type PreviewTrack } from "@/components/audio/Player";
import { DetailSkeleton } from "@/components/music/DetailSkeleton";
import { ReleaseCrates } from "@/components/music/ReleaseCrates";
import { artistBySlug, artists, workOf } from "@/content/artists";
import { formatDate } from "@/content/catalog";
import { fmtDuration, songFor, totalDuration } from "@/content/music";
import { previewQueue, toLibSong } from "@/lib/libSongs";

export function generateStaticParams() {
  return artists.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/artists/[slug]">): Promise<Metadata> {
  const a = artistBySlug.get((await params).slug as "encore" | "calm");
  if (!a) return {};
  return {
    title: `${a.alias} (${a.name}) - seedhe maut`,
    description: `${a.alias}: ${a.roles.join(", ").toLowerCase()}, one half of seedhe maut. From ${a.from}. Solo work, features and previews.`,
    openGraph: { images: [a.photo] },
  };
}

export default function ArtistPage({ params }: PageProps<"/artists/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Artist params={params} />
    </Suspense>
  );
}

async function Artist({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = artistBySlug.get(slug as "encore" | "calm");
  if (!a) notFound();

  const index = artists.indexOf(a) + 1;
  const other = artists.find((x) => x.slug !== a.slug)!;
  const work = workOf(a.slug);
  const p = work.project;

  // The project gets its own spotlight, so its songs aren't repeated in the cards below.
  const rest = work.mine.filter((s) => !p || !s.appearances.some((x) => x.release === p.slug)).map(toLibSong);
  rest.sort((x, y) => y.date.localeCompare(x.date));
  const restQueue = previewQueue(rest);

  const rows =
    p?.tracks.map((t) => {
      const song = songFor(t, p);
      const preview: PreviewTrack | null = t.preview
        ? { src: t.preview, title: t.title, artists: t.artists, artwork: p.artwork, href: song ? `/music/${song.slug}` : undefined }
        : null;
      return { t, song, preview };
    }) ?? [];
  const projectQueue = rows.map((r) => r.preview).filter((x): x is PreviewTrack => !!x);

  const stats = [
    { n: work.duoSongs, label: "Songs as seedhe maut" },
    { n: work.solo.length, label: "Solo songs" },
    { n: work.features.length, label: "Features" },
  ];

  return (
    <article>
      <ArtistHero index={index} alias={a.alias} name={a.name} marquee={a.marquee} roles={a.roles} photo={a.photo} color={a.color} />

      {/* ---------- facts + numbers ---------- */}
      <section className="border-y border-white/10" aria-label="At a glance">
        <dl className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4 *:min-w-0">
          {a.facts.map((f) => (
            <div key={f.k} className="bg-[var(--bg)] px-4 py-5 sm:px-8">
              <dt className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">{f.k}</dt>
              <dd className="mt-1.5 text-[15px] leading-snug">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid grid-cols-1 gap-12 px-4 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:py-24 *:min-w-0">
        <div>
          <p className="font-mono text-[10px] tracking-[0.35em]" style={{ color: a.color }}>
            THE STORY
          </p>
          <p className="mt-5 text-2xl leading-snug text-[var(--fg)] sm:text-3xl">{a.bio[0]}</p>
          {a.bio.slice(1).map((b) => (
            <p key={b.slice(0, 20)} className="mt-5 max-w-2xl leading-relaxed text-[var(--fg)]/70">
              {b}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-6 lg:pt-10">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-4 border-b border-white/10 pb-4">
              <span className="font-display text-7xl leading-none tabular-nums" style={{ color: a.color }}>
                {s.n}
              </span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">{s.label}</span>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            {a.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/15 px-3 py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors hover:border-white/50"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- solo project spotlight ---------- */}
      {p && (
        <section className="relative isolate overflow-hidden px-4 py-16 sm:px-8 lg:py-24" style={{ background: p.tone.bg }} aria-labelledby="project-title">
          {p.artwork && <Image src={p.artwork} alt="" fill sizes="100vw" aria-hidden className="-z-10 scale-125 object-cover opacity-25 blur-3xl" />}
          <p className="font-mono text-[10px] tracking-[0.35em]" style={{ color: a.color }}>
            THE SOLO PROJECT
          </p>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,380px)_1fr] md:gap-12 *:min-w-0">
            <Link href={`/albums/${p.slug}`} className="group relative block aspect-square w-full max-w-[380px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              {p.artwork && (
                <Image src={p.artwork} alt={`${p.title} cover`} fill sizes="380px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              )}
            </Link>
            <div>
              <h2 id="project-title" className="font-display text-5xl leading-[0.9] uppercase sm:text-7xl">
                {p.title}
              </h2>
              <p className="mt-3 font-mono text-[10px] tracking-[0.25em] text-[var(--fg)]/60 uppercase">
                {p.artists} · {formatDate(p)} · {p.tracks.length} tracks {totalDuration(p.tracks) && `· ${totalDuration(p.tracks)}`}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <PlayAllButton queue={projectQueue} tone={a.color} />
                <Link href={`/albums/${p.slug}`} className="font-mono text-[10px] tracking-[0.25em] uppercase hover:text-[var(--accent)]">
                  Album page →
                </Link>
              </div>
              <ol className="mt-8 border-t border-white/10">
                {rows.map(({ t, song, preview }, i) => (
                  <li key={`${t.n}-${t.title}`} className="group relative flex items-center gap-3 border-b border-white/[0.07] py-2.5">
                    <span className="w-6 text-right font-mono text-[10px] text-[var(--muted)] tabular-nums">{String(t.n ?? i + 1).padStart(2, "0")}</span>
                    <span className="relative z-10">
                      <PreviewButton track={preview} queue={projectQueue} size="sm" tone={a.color} />
                    </span>
                    <div className="min-w-0 flex-1">
                      {song ? (
                        <Link href={`/music/${song.slug}`} className="block truncate after:absolute after:inset-0 group-hover:text-[var(--accent)]">
                          {t.title}
                        </Link>
                      ) : (
                        <span className="block truncate">{t.title}</span>
                      )}
                      <span className="block truncate text-xs text-[var(--muted)]">{t.artists}</span>
                    </div>
                    <span className="font-mono text-xs text-[var(--muted)] tabular-nums">{fmtDuration(t.durationMs)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* ---------- singles + features ---------- */}
      <section className="px-4 py-16 sm:px-8" aria-labelledby="work-title">
        <p className="font-mono text-[10px] tracking-[0.35em]" style={{ color: a.color }}>
          WITHOUT THE OTHER HALF
        </p>
        <h2 id="work-title" className="font-display mt-3 text-5xl leading-none uppercase sm:text-7xl">
          Singles &amp; features
        </h2>
        <p className="mt-3 max-w-xl text-[var(--fg)]/60">
          Every song {a.alias} put out solo or as a guest on someone else&apos;s track - newest first. Tap a cover for the previews.
        </p>
        <ReleaseCrates list={rest} byYear queue={restQueue} />
      </section>

      {/* ---------- before the duo ---------- */}
      {work.preDuo.map((r) => (
        <section key={r.slug} className="mx-4 mb-16 flex flex-col gap-5 border border-dashed border-white/15 p-5 sm:mx-8 sm:flex-row sm:items-center">
          {r.artwork && (
            <div className="relative aspect-square w-24 shrink-0 overflow-hidden">
              <Image src={r.artwork} alt={`${r.title} cover`} fill sizes="96px" className="object-cover" />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--muted)]">BEFORE SEEDHE MAUT · {formatDate(r).toUpperCase()}</p>
            <p className="font-display mt-1 text-3xl uppercase">{r.title}</p>
            <p className="mt-1 text-sm text-[var(--fg)]/60">{r.note}</p>
          </div>
          <Link href={`/universe#${r.slug}`} className="shrink-0 font-mono text-[10px] tracking-[0.25em] uppercase hover:text-[var(--accent)] sm:ml-auto">
            On the map →
          </Link>
        </section>
      ))}

      {/* ---------- the other half ---------- */}
      <Link
        href={`/artists/${other.slug}`}
        className="group relative isolate block overflow-hidden border-t border-white/10 px-4 py-16 sm:px-8 sm:py-24"
        aria-label={`The other half: ${other.alias}`}
      >
        <div
          className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(ellipse 60% 80% at 80% 50%, ${other.color}33, transparent 70%)` }}
          aria-hidden
        />
        <div className="flex items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--muted)]">THE OTHER HALF</p>
            <p className="font-display mt-3 text-[16vw] leading-[0.85] uppercase transition-colors sm:text-[9vw]" style={{ color: other.color }}>
              {other.alias} →
            </p>
            <p className="mt-3 text-[var(--fg)]/60">{other.line}</p>
          </div>
          <div className="relative hidden aspect-square w-48 shrink-0 overflow-hidden grayscale transition-all duration-500 group-hover:grayscale-0 sm:block lg:w-64">
            <Image src={other.photo} alt="" fill sizes="256px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </Link>

      <footer className="px-4 pb-6 font-mono text-[10px] leading-relaxed tracking-[0.15em] text-[var(--muted)] sm:px-8">
        SOURCES:{" "}
        {a.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && " · "}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--fg)]">
              {s.label}
            </a>
          </span>
        ))}
        . PHOTO VIA GENIUS. BIO WRITTEN BY THIS FAN SITE.
      </footer>
    </article>
  );
}
