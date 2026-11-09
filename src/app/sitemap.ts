import type { MetadataRoute } from "next";

const base = "https://www.thinkingmachinesncsu.org";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/team`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
