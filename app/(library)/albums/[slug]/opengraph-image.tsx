import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { albumBySlug, albums } from "@/content/music";
import { KIND_LABEL } from "@/lib/universe";

export const alt = "An album on Seedhe Made";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = albumBySlug.get((await params).slug);
  if (!a) return ogImage({ kicker: "Album", title: "Seedhe Made" });
  return ogImage({
    kicker: `${KIND_LABEL[a.kind]} · ${a.date.slice(0, 4)} · ${a.tracks.length} tracks`,
    title: a.romanized ?? a.title,
    sub: a.artists,
    image: a.artwork,
    accent: a.tone.ink,
  });
}
