import { primaryPhoto } from "@/lib/search-metadata";
import type { MetadataRoute } from "next";
import posts from "@/lib/posts.json";
import archives from "@/lib/archives.json";
import { siteUrl, indexingEnabled } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const core = [
    "/",
    "/about-us/",
    "/accommodation/",
    "/activity-tariffs/",
    "/gallery-pinterest/",
    "/contact-us/",
    "/blogs/",
    "/privacy/",
    "/faq-page/",
    "/site-map/",
    "/video/",
    "/day-outing/",
    "/group-packages/",
    "/facilities-experiences/",
  ];
  const entries: MetadataRoute.Sitemap = core.map((path) => {
    const photo = primaryPhoto(path);
    return { url: siteUrl + path, ...(photo ? { images: [siteUrl + photo.src] } : {}) };
  });
  for (const p of posts)
    entries.push({
      url: `${siteUrl}/${p.slug}/`,
      lastModified: new Date(p.modifiedAt),
      ...(p.image ? { images: [siteUrl + p.image.src] } : {}),
    });
  for (const a of archives)
    if (!core.includes(a.path)) entries.push({ url: siteUrl + a.path });
  return entries;
}
