import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { albums } from "@/content/music";

export const alt = "Every seedhe maut album";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  const latest = albums.filter((a) => a.credit === "duo").at(-1);
  return ogImage({ kicker: "The body of work", title: "Albums", sub: `${albums.length} records, from 2 Ka Pahada to today`, image: latest?.artwork });
}
