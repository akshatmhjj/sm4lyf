import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { duoPhoto } from "@/content/eras";

export const alt = "Seedhe Made - a seedhe maut fan site";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "Encore ABJ × Calm · DL91", title: "Seedhe Made", sub: "Every bar, every era, every verse.", image: duoPhoto.src, imageShape: "photo" });
}
