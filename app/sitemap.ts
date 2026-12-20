import type { MetadataRoute } from "next";
import { SITE } from "./lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/computer-repair", "/iphone-repair", "/contact"].map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
  }));
}
