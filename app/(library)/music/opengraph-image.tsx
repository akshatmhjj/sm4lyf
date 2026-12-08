import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { songs } from "@/content/music";

export const alt = "Every seedhe maut song";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "The library", title: "Every song", sub: `${songs.length} songs · play a preview of any of them` });
}
