"use client";

/**
 * Custom Next.js image loader that bypasses Vercel's `/_next/image` optimizer.
 * Sanity CDN URLs get width/quality/auto-format params; static assets are returned as-is
 * (pre-optimized WebP in /public).
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.includes("cdn.sanity.io")) {
    try {
      const url = new URL(src);
      url.searchParams.set("auto", "format");
      if (!url.searchParams.has("fit")) {
        url.searchParams.set(
          "fit",
          url.searchParams.has("h") ? "min" : "max",
        );
      }
      if (url.searchParams.has("h") && url.searchParams.has("w")) {
        const originalHeight = parseInt(url.searchParams.get("h")!, 10);
        const originalWidth = parseInt(url.searchParams.get("w")!, 10);
        if (originalWidth > 0) {
          url.searchParams.set(
            "h",
            Math.round((originalHeight / originalWidth) * width).toString(),
          );
        }
      }
      url.searchParams.set("w", width.toString());
      if (quality) {
        url.searchParams.set("q", quality.toString());
      } else if (!url.searchParams.has("q")) {
        url.searchParams.set("q", "75");
      }
      return url.href;
    } catch {
      return src;
    }
  }

  return src;
}
