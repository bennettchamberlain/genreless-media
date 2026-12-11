import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Route all next/image URLs through our loader (Sanity CDN / static passthrough).
    // This disables Vercel's built-in Image Optimization API (`/_next/image`).
    loader: "custom",
    loaderFile: "./imageLoader.ts",
  },
  env: {
    // Matches the behavior of `sanity dev` which sets styled-components to use the fastest way of inserting CSS rules in both dev and production. It's default behavior is to disable it in dev mode.
    SC_DISABLE_SPEEDY: "false",
  },
};

export default nextConfig;
