import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio.vijaysinghnegi672.workers.dev/";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
