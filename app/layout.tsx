import type { Metadata, Viewport } from "next";
import Header from "@/components/header";
import { Footer } from "@/components/sections";
import Analytics from "@/components/analytics";
import { siteUrl, indexingEnabled, business } from "@/lib/site";
import brand from "@/lib/brand.json";
import media from "@/lib/media.json";
import "./globals.css";
const socialImage = media.find(
  (image) => image.src === "/images/pinewood-cottages-exterior.webp",
)!;
export const viewport: Viewport = { themeColor: "#203e31" };
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Farmers Son Resort | Rustic Stays & Adventure in Sakleshpur",
    template: "%s | Farmers Son Resort",
  },
  description:
    "Discover rustic cottages, bamboo cabins, camping, swimming and outdoor adventures at Farmers Son Resort near Sakleshpur. Enquire directly for your next getaway.",
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed/" } },
  robots: { index: indexingEnabled, follow: indexingEnabled },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.name,
    title: "Farmers Son Resort · Sakleshpur",
    description: "Simple stays. Outdoor days. Good company in Malnad.",
    images: [
      {
        url: "/images/pinewood-cottages-exterior.webp",
        width: socialImage.width,
        height: socialImage.height,
        alt: "Pinewood cottages at Farmers Son Resort",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
const schema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: business.name,
  url: siteUrl,
  telephone: business.phone,
  logo: siteUrl + brand.src,
  email: business.email,
  sameAs: [
    "https://www.facebook.com/farmerssonresort",
    "https://www.instagram.com/farmerssoncamping/",
    "https://youtube.com/@farmerssonresortadventurou2065",
    business.reviews,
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
    postalCode: "573134",
    addressCountry: "IN",
  },
  image: `${siteUrl}/images/pinewood-cottages-exterior.webp`,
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
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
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
