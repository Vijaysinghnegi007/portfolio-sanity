import type { MetadataRoute } from "next";
import { SITE_HOME_URL, SITE_LAST_MODIFIED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_HOME_URL,
      lastModified: SITE_LAST_MODIFIED,
    },
  ];
}
