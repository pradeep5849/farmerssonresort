import type { Metadata, Viewport } from "next";
import VisitorTools from "@/components/visitor-tools";
import Header from "@/components/header";
import { Footer } from "@/components/sections";
import Analytics from "@/components/analytics";
import { siteUrl, indexingEnabled } from "@/lib/site";
import { schema } from "@/lib/resort-schema";
import { searchMetadata } from "@/lib/search-metadata";
import "./globals.css";
export const viewport: Viewport = { themeColor: "#203e31" };
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(indexingEnabled && process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: indexingEnabled,
    follow: indexingEnabled,
    ...(indexingEnabled ? { googleBot: { index: true, follow: true, "max-image-preview": "large" as const } } : {}),
  },
  ...searchMetadata(
    "/",
    "Farmers Son Resort in Sakleshpur | Stays & Adventure",
    "Explore stays, outdoor activities and tariffs at Farmers Son Resort in Sakleshpur.",
  ),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        {indexingEnabled && <VisitorTools />}
        <main id="main-content">{children}</main>
        <Footer analytics={<Analytics launchEnabled={indexingEnabled} />} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
