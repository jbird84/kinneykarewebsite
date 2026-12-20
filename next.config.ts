import type { NextConfig } from "next";

// Old WordPress addresses (2017–2026). They point at the new pages so links
// and search results that still use them keep working and keep their credit.
const OLD_PAGES: [string, string][] = [
  ["/pc-repair", "/computer-repair"],
  ["/data-recovery", "/iphone-repair"],
  ["/about-us", "/#about"],
  ["/contact-us", "/contact"],
  ["/free-custom-website-design-small-business", "/"],
  ["/feed", "/"],
  ["/comments/feed", "/"],
];

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...OLD_PAGES.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // Anything else WordPress served (uploads, wp-admin, ?p= links)
      { source: "/wp-:rest(.*)", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
