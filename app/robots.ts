import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: indexingEnabled ? "/" : undefined,
      disallow: indexingEnabled ? undefined : "/",
    },
    sitemap: indexingEnabled ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
