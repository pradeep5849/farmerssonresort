import { business, siteUrl } from "@/lib/site";
import brand from "@/lib/brand.json";
import { publicAssetOrigin } from "@/lib/search-metadata";

export const schema = {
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
