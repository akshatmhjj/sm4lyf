import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { releases } from "@/content/catalog";

export const alt = "The map: every seedhe maut release on one timeline";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "The map", title: "Every release, one timeline", sub: `${releases.length} releases · 2016 → 2026` });
}
