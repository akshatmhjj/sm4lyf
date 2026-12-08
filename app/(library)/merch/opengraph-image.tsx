import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { merch } from "@/content/merch";

export const alt = "Official seedhe maut merch from MAAL";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  // The store's football shot is a PNG (the image renderer can't read WebP).
  const ball = merch.find((m) => m.image.endsWith(".png") && m.name.includes("Football"));
  return ogImage({ kicker: "Official merch · via MAAL", title: "Maal", sub: `${merch.length} pieces from their own store`, image: ball?.image });
}
