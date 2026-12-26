import type { Metadata } from "next";
import media from "./media.json";
import verifiedPairs from "./migration-metadata.json";
import { business, indexingEnabled, siteUrl } from "./site";

type SocialImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const pairs: Record<string, { title: string; description: string }> = verifiedPairs;
const defaultImage = media.find((image) => image.src === "/images/pinewood-cottages-exterior.webp")!;
const pageImages: Record<string, string> = {
  "/": "/images/hero/pool.webp",
  "/gallery-pinterest/": "/images/hero/pool.webp",
  "/activity-tariffs/": "/images/hero/pool.webp",
};
const pool = {
  src: "/images/hero/pool.webp",
  alt: "Swimming pool and changing rooms at Farmers Son Resort in Sakleshpur",
  width: 1440,
  height: 1440,
};

export const publicAssetOrigin = indexingEnabled ? siteUrl : "https://farmerssonresort.in";

export function searchMetadata(
  path: string,
  fallbackTitle: string,
  fallbackDescription: string,
  image?: SocialImage | null,
): Metadata {
  const { title, description } = pairs[path] ?? {
    title: fallbackTitle,
    description: fallbackDescription,
  };
  const photo = image ?? (pageImages[path] ? pool : defaultImage);
  const shareImage = {
    url: new URL(photo.src, publicAssetOrigin).href,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed/" } },
    openGraph: {
      title: path === "/" ? "Farmers Son Resort Sakleshpur | Cottages, Camping & Swimming" : title,
      description,
      url: path,
      type: "website",
      locale: "en_IN",
      siteName: business.name,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
