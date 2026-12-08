import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { songBySlug, songs } from "@/content/music";

export const alt = "A song on Seedhe Made";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return songs.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = songBySlug.get((await params).slug);
  if (!s) return ogImage({ kicker: "Song", title: "Seedhe Made" });
  return ogImage({ kicker: `${s.feature ? "Feature" : "Song"} · ${s.date.slice(0, 4)}`, title: s.title, sub: s.artists, image: s.artwork });
}
