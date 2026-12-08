import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // AVIF first (smallest), WebP as the fallback.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    // Official cover art (Apple), video thumbnails (YouTube), artist and press photos
    remotePatterns: [
      { protocol: "https", hostname: "*.mzstatic.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "images.genius.com" },
      { protocol: "https", hostname: "rollingstoneindia.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "www.seedhemaut.com", pathname: "/wp-content/**" },
      { protocol: "https", hostname: "www.vice.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" },
      { protocol: "https", hostname: "cdn.shopify.com", pathname: "/s/files/1/1005/3537/**" },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
