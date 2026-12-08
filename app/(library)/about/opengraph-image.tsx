import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
export const alt = "About Seedhe Made";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "About this place", title: "Made by a fan, for the Nation", sub: "Real photos, sourced facts, nothing for sale" });
}
