import type { NextConfig } from "next";

// Static export for GitHub Pages (https://kush-fanta.github.io). There is no image server on Pages,
// so images are served as-is (they are pre-optimised WebP in /public).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
