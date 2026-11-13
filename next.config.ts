import type { NextConfig } from "next";
import legacyRedirects from "./lib/legacy-redirects.json";
import queryRedirects from "./lib/legacy-query-redirects.json";
const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.farmerssonresort.com" }],
        destination: "https://farmerssonresort.com/:path*",
        permanent: true,
      },
      ...legacyRedirects.map(({ source, destination, permanent }) => ({
        source,
        destination,
        permanent,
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
