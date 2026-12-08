import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { media, type MediaKey } from "@/content/media";

export type ResolvedMedia = { src: string | null; alt: string; kind: "image" | "video" };

/** Returns the file's URL when it exists in `public/`, otherwise `src: null`. */
export function resolveMedia(key: MediaKey): ResolvedMedia {
  const m = media[key];
  const onDisk = path.join(process.cwd(), "public", m.src);
  return { src: existsSync(onDisk) ? m.src : null, alt: m.alt, kind: m.kind };
}
