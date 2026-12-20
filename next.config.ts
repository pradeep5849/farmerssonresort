import type { NextConfig } from "next";
import legacyRedirects from "./lib/legacy-redirects.json";
import mediaFamilies from "./lib/legacy-media-families.json";
import queryRedirects from "./lib/legacy-query-redirects.json";
const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      ...[
        ["/hassantourism", "/tag/hassan-tourist-places/"],
        ["/aboutus", "/about-us/"],
        ["/blog", "/blogs/"],
      ].map(([source, destination]) => ({
        source,
        has: [{ type: "host" as const, value: "www.farmerssonresort.com" }],
        destination: `https://farmerssonresort.com${destination}`,
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.farmerssonresort.com" }],
        destination: "https://farmerssonresort.com/:path*",
        permanent: true,
      },
      { source: "/hassantourism", destination: "/tag/hassan-tourist-places/", permanent: true },
      ...legacyRedirects.map(({ source, destination, permanent }) => ({
        source,
        destination,
        permanent,
      })),
      ...mediaFamilies.map(({ stem, extension, destination }) => ({
        source: `${stem}:variant(-scaled|-\\d+x\\d+|-scaled-\\d+x\\d+)?.${extension}`,
        destination,
        permanent: true,
      })),
      ...queryRedirects
        .filter((r) => r.destination !== "/")
        .map((r) => ({
          source: "/",
          has: [{ type: "query" as const, key: r.key, value: String(r.id) }],
          destination: r.destination,
          permanent: true,
        })),
      { source: "/blogs/page/1", destination: "/blogs/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/hero/pool-v1-:width(480|720|768|960).avif",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          ...(process.env.SITE_INDEXABLE === "true"
            ? []
            : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
        ],
      },
    ];
  },
};
export default config;
