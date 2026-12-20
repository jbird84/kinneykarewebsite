import type { NextConfig } from "next";

// Built as plain files for Cloudflare Pages. Old WordPress redirects live in
// public/_redirects and cache rules in public/_headers, since a static export
// can't run Next's redirects() or headers().
const nextConfig: NextConfig = {
  output: "export",
  // No image server on a static host; the logos are already sized.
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
