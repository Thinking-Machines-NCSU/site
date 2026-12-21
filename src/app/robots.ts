import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // /ops is the officer-only tool (served from a separate project); keep it out of search.
    rules: { userAgent: "*", allow: "/", disallow: "/ops" },
    sitemap: "https://www.thinkingmachinesncsu.org/sitemap.xml",
  };
}
