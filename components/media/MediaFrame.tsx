import Image from "next/image";
import type { ResolvedMedia } from "@/lib/media";

/**
 * Shows a real photo when the file exists; otherwise an on-brand poster built
 * from the given type (`fallback`) so the layout never shows a broken box.
 */
export function MediaFrame({
  media,
  fallback,
  tone = "var(--accent)",
  className = "",
  priority = false,
  sizes = "100vw",
  imageClassName = "",
}: {
  media: ResolvedMedia;
  fallback: string;
  tone?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Extra classes for the photo itself (e.g. object position, filters). */
  imageClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden [container-type:inline-size] ${className}`}>
      {media.src ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imageClassName}`}
        />
      ) : (
        <div
          className="absolute inset-0 flex items-end p-4"
          style={{
            background: `radial-gradient(120% 90% at 30% 20%, color-mix(in srgb, ${tone} 35%, transparent), transparent 60%), repeating-linear-gradient(135deg, color-mix(in srgb, ${tone} 10%, transparent) 0 2px, transparent 2px 14px)`,
          }}
          role="img"
          aria-label={media.alt}
        >
          <span
            className="font-display pointer-events-none absolute inset-x-[6cqw] bottom-[4cqw] text-[26cqw] leading-[0.85] uppercase opacity-30 select-none"
            style={{ color: tone }}
            aria-hidden
          >
            {fallback}
          </span>
          <span className="absolute top-[5cqw] left-[6cqw] font-mono text-[10px] tracking-[0.3em] opacity-60" style={{ color: tone }} aria-hidden>
            SM · DL91
          </span>
        </div>
      )}
    </div>
  );
}
