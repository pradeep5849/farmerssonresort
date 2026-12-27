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
const homeSocialImage: SocialImage = {
  src: "/images/social/home-pinewood-cottages-v3-1200x630.jpg",
  alt: "Pinewood cottages with covered verandas and garden paths at Farmers Son Resort in Sakleshpur",
  width: 1200,
  height: 630,
};
// Keep each preferred photo aligned with a visible element on the same page.
const pageImages: Record<string, string> = {
  "/": "pool-slide-and-gardens",
  "/about-us/": "bamboo-cabins-exterior",
  "/accommodation/": "pinewood-cottages-exterior",
  "/activity-tariffs/": "giant-chess-board",
  "/gallery-pinterest/": "pinewood-cottages-exterior",
  "/contact-us/": "resort-garden-walkway",
  "/faq-page/": "garden-heart-installation",

};

export function primaryPhoto(path: string): SocialImage | undefined {
  if (path === "/group-packages/") return {
    src: "/images/group-dining-hall.webp",
    alt: "Covered group dining hall with wooden tables and chairs",
    width: 1296, height: 2304,
  };
  if (path === "/day-outing/" || path === "/facilities-experiences/") return {
    src: "/images/hero/pool.webp",
    alt: "Swimming pool and changing rooms at Farmers Son Resort in Sakleshpur",
    width: 1440, height: 1440,
  };
  return media.find(item => item.src === `/images/${pageImages[path]}.webp`);
}

export function primaryImageOfPage(photo: SocialImage) {
  return {
    "@type": "ImageObject",
    url: publicAssetOrigin + photo.src,
    contentUrl: publicAssetOrigin + photo.src,
    width: photo.width,
    height: photo.height,
    caption: photo.alt,
  };
}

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
  const photo = path === "/" && !image ? homeSocialImage : (image ?? primaryPhoto(path) ?? defaultImage);
  const imageUrl = new URL(photo.src, publicAssetOrigin).href;
  const shareImage = {
    url: imageUrl,
    ...(photo.src.endsWith(".jpg") ? { secureUrl: imageUrl, type: "image/jpeg" } : {}),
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
