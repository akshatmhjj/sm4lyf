/**
 * Media manifest. Drop real seedhe maut files into `public/media/` with these
 * exact names and they appear across the site automatically. Missing files fall
 * back to a designed, on-brand placeholder - never a broken image.
 */
export const media = {
  logo: { src: "/media/logo.svg", kind: "image", alt: "seedhe maut logo" },
  heroVideo: { src: "/media/hero.mp4", kind: "video", alt: "seedhe maut live" },
  heroPoster: { src: "/media/hero.jpg", kind: "image", alt: "seedhe maut on stage" },
  encore: { src: "/media/encore.jpg", kind: "image", alt: "Encore ABJ" },
  calm: { src: "/media/calm.jpg", kind: "image", alt: "Calm" },
  "era-bayaan": { src: "/media/eras/bayaan.jpg", kind: "image", alt: "Bayaan cover art" },
  "era-na": { src: "/media/eras/na.jpg", kind: "image", alt: "न cover art" },
  "era-nayaab": { src: "/media/eras/nayaab.jpg", kind: "image", alt: "Nayaab cover art" },
  "era-lunch-break": {
    src: "/media/eras/lunch-break.jpg",
    kind: "image",
    alt: "Lunch Break cover art",
  },
  "era-shakti": { src: "/media/eras/shakti.jpg", kind: "image", alt: "Shakti cover art" },
} as const;

export type MediaKey = keyof typeof media;
