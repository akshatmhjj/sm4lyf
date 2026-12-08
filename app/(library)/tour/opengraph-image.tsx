import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { LEGS } from "@/content/tour";

export const alt = "seedhe maut on tour";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  const shows = LEGS.reduce((n, l) => n + l.shows.length, 0);
  return ogImage({ kicker: "On the road", title: "Tour", sub: `SMX World Tour · SMX India · Rolling Loud India · ${shows} shows` });
}
