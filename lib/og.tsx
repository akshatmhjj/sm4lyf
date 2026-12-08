import { ImageResponse } from "next/og";

/**
 * Link-preview cards (WhatsApp, Instagram, X, iMessage…): one look for every page.
 * Fonts come from Google Fonts the same way next/font gets them, once per build.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

const INK = "#f4f1ea";
const BG = "#07060a";
const ACCENT = "#ff3b1f";

async function googleFont(family: string): Promise<ArrayBuffer> {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${family}`);
  return (await fetch(url)).arrayBuffer();
}

let fonts: Promise<[ArrayBuffer, ArrayBuffer]> | null = null;
const loadFonts = () => (fonts ??= Promise.all([googleFont("Anton"), googleFont("JetBrains+Mono")]));

export type OgCard = {
  /** Small line above the title. */
  kicker: string;
  title: string;
  /** One line under the title. */
  sub?: string;
  /** Square artwork or a photo on the right (JPEG or PNG). */
  image?: string | null;
  /** "square" for cover art, "photo" fills the right half. */
  imageShape?: "square" | "photo";
  accent?: string;
};

export async function ogImage({ kicker, title, sub, image, imageShape = "square", accent = ACCENT }: OgCard) {
  const [anton, mono] = await loadFonts();
  const long = title.length > 18;
  const photo = image && imageShape === "photo";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: BG, color: INK, position: "relative" }}>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" style={{ position: "absolute", right: 0, top: 0, width: 600, height: 630, objectFit: "cover" }} />
        )}
        {photo && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: 600,
              height: 630,
              background: `linear-gradient(90deg, ${BG} 0%, rgba(7,6,10,0.15) 45%, rgba(7,6,10,0) 100%)`,
            }}
          />
        )}

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", flex: 1 }}>
          <div style={{ display: "flex", fontFamily: "Mono", fontSize: 22, letterSpacing: 6, color: accent }}>{kicker.toUpperCase()}</div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: image ? 620 : 1050 }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Anton",
                fontSize: long ? 92 : 132,
                lineHeight: 0.95,
                textTransform: "uppercase",
              }}
            >
              {title}
            </div>
            {sub && <div style={{ display: "flex", marginTop: 22, fontFamily: "Mono", fontSize: 26, color: "rgba(244,241,234,0.7)" }}>{sub}</div>}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Anton", fontSize: 34, letterSpacing: 1 }}>
            <div style={{ display: "flex", width: 14, height: 14, background: accent }} />
            SEEDHE MADE
            {!image || photo ? (
              <div style={{ display: "flex", fontFamily: "Mono", fontSize: 20, color: "rgba(244,241,234,0.5)", marginLeft: 8 }}>
                A SEEDHE MAUT FAN SITE
              </div>
            ) : null}
          </div>
        </div>

        {image && !photo && (
          <div style={{ display: "flex", alignItems: "center", paddingRight: 72 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" width={430} height={430} style={{ boxShadow: `18px 18px 0 ${accent}` }} />
          </div>
        )}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Anton", data: anton, weight: 400, style: "normal" },
        { name: "Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
