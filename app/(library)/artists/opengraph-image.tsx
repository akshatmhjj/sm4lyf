import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { duoPhoto } from "@/content/eras";

export const alt = "Encore ABJ and Calm of seedhe maut";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "Two halves, one name", title: "Encore ABJ × Calm", sub: "How they got here, 2017 → 2026", image: duoPhoto.src, imageShape: "photo" });
}
