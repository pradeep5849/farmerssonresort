import type { MetadataRoute } from "next";
import posts from "@/lib/posts.json";
import { siteUrl, indexingEnabled } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  return [
    "",
    "about-us",
    "accommodation",
    "activity-tariffs",
    "gallery-pinterest",
    "contact-us",
    "blogs",
    "privacy",
    ...posts.map((p) => p.slug),
  ].map((p) => ({ url: `${siteUrl}/${p ? p + "/" : ""}` }));
}
