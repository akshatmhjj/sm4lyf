import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { artistBySlug, artists } from "@/content/artists";

export const alt = "A member of seedhe maut";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return artists.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = artistBySlug.get((await params).slug as "encore" | "calm");
  if (!a) return ogImage({ kicker: "seedhe maut", title: "Seedhe Made" });
  return ogImage({ kicker: a.roles.join(" · "), title: a.alias, sub: `${a.name} · ${a.from}`, image: a.photo, accent: a.color });
}
