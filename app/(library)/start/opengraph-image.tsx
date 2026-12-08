import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { startChapters } from "@/content/start";

export const alt = "Where to start with seedhe maut";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  const n = startChapters.reduce((sum, c) => sum + c.songs.length, 0);
  return ogImage({ kicker: "New here?", title: "Start here", sub: `${n} songs · ${startChapters.length} chapters · 2017 → 2026` });
}
