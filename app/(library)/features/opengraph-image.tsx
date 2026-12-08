import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { featureSongs, hosts } from "@/content/features";

export const alt = "Every seedhe maut guest verse";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "Guest verses", title: "Features", sub: `${featureSongs.length} songs with ${hosts.length} artists` });
}
