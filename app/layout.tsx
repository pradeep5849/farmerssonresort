import type { Metadata, Viewport } from "next";
import VisitorTools from "@/components/visitor-tools";
import Header from "@/components/header";
import { Footer } from "@/components/sections";
import Analytics from "@/components/analytics";
import { siteUrl, indexingEnabled, business } from "@/lib/site";
import brand from "@/lib/brand.json";
import { publicAssetOrigin, searchMetadata } from "@/lib/search-metadata";
import "./globals.css";
export const viewport: Viewport = { themeColor: "#203e31" };
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(indexingEnabled && process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: { index: indexingEnabled, follow: indexingEnabled },
  ...searchMetadata(
    "/",
    "Farmers Son Resort in Sakleshpur | Stays & Adventure",
    "Explore stays, outdoor activities and tariffs at Farmers Son Resort in Sakleshpur.",
  ),
};
const schema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": siteUrl + "/#resort",
  name: business.name,
  url: siteUrl,
  alternateName: "Farmers Son Resort & Adventurous Sports",
  geo: { "@type": "GeoCoordinates", latitude: 12.9718539, longitude: 75.9273688 },
  hasMap: "https://www.google.com/maps?cid=3326350008580026833",
  telephone: business.phone,
  logo: publicAssetOrigin + brand.src,
  email: business.email,
  contactPoint: [business.phone, business.alternatePhone].map((telephone) => ({
    "@type": "ContactPoint",
    telephone,
    email: business.email,
  })),
  checkinTime: "12:00:00+05:30",
  checkoutTime: "10:00:00+05:30",
  mainEntityOfPage: siteUrl + "/",
  sameAs: [
    "https://www.facebook.com/farmerssonresort",
    "https://www.instagram.com/farmerssoncamping/",
    "https://youtube.com/@farmerssonresortadventurou2065",
    business.reviews,
    "https://www.google.com/maps?cid=3326350008580026833",
  ],
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Swimming pool",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Covered dining hall",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Private drive-in cinema by arrangement",
      value: true,
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Heddurga Road, near Gundan Bellur, Palya Circle, Kittaganamane",
    addressLocality: "Sakleshpur",
    addressRegion: "Karnataka",
    postalCode: "573214",
    addressCountry: "IN",
  },
  image: `${publicAssetOrigin}/images/pinewood-cottages-exterior.webp`,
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
