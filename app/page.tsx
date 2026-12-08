import { Duo } from "@/components/intro/Duo";
import { Eras } from "@/components/intro/Eras";
import { Hero } from "@/components/intro/Hero";
import { Origin } from "@/components/intro/Origin";
import { Outro } from "@/components/intro/Outro";
import { MediaFrame } from "@/components/media/MediaFrame";
import { formatDate } from "@/content/catalog";
import { duo, duoPhoto, eras, origin } from "@/content/eras";
import { resolveMedia } from "@/lib/media";

export default function Home() {
  const covers = Object.fromEntries(
    eras.map((e) => [
      e.slug,
      <MediaFrame
        key={e.slug}
        media={{ src: e.artwork, alt: `${e.title} cover art`, kind: "image" }}
        fallback={e.title.split(" ")[0]}
        tone={e.tone.ink}
        className="h-full w-full shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]"
        sizes="(min-width: 768px) 48vh, 100vw"
      />,
    ])
  );
  const eraCards = eras.map((e) => ({
    slug: e.slug,
    title: e.title,
    romanized: e.romanized,
    year: e.year,
    dateLabel: formatDate(e).toUpperCase(),
    kind: e.kind,
    label: e.label,
    hook: e.hook,
    trackCount: e.tracks.length || e.trackCount || 1,
    tone: e.tone,
  }));

  const members = duo.map((m) => {
    const local = resolveMedia(m.media);
    return {
      ...m,
      frame: (
        <MediaFrame
          media={{ ...local, src: local.src ?? m.photo, alt: `${m.alias} (${m.name})` }}
          fallback={m.alias.split(" ")[0].toUpperCase()}
          tone={m.slug === "encore" ? "#ff3b1f" : "#3ddcff"}
          className="h-full w-full"
          imageClassName="object-[50%_30%] transition-[filter,transform] duration-700 grayscale-[35%] group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-within:grayscale-0"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      ),
    };
  });

  const together = (
    <figure className="relative">
      <MediaFrame
        media={{ src: duoPhoto.src, alt: duoPhoto.alt, kind: "image" }}
        fallback="SEEDHE MAUT"
        className="aspect-[4/5] w-full rounded-sm sm:aspect-[21/9]"
        imageClassName="object-[50%_30%]"
        sizes="100vw"
      />
      <figcaption className="absolute right-3 bottom-3 font-mono text-[9px] tracking-[0.25em] text-white/70 sm:text-[10px]">
        {duoPhoto.credit}
      </figcaption>
    </figure>
  );

  return (
    <main id="main">
      <Hero video={resolveMedia("heroVideo")} poster={resolveMedia("heroPoster")} />
      <Origin lines={origin} />
      <Duo members={members} together={together} />
      <Eras eras={eraCards} covers={covers} />
      <Outro />
      <footer className="border-t border-white/10 px-4 py-8 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] sm:px-12">
        A FAN-BUILT TRIBUTE. NOT AFFILIATED WITH SEEDHE MAUT, AZADI RECORDS OR DL91 ERA.
      </footer>
    </main>
  );
}
