import { siteUrl, stays } from "./site";

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: siteUrl + item.path,
    })),
  };
}

export function accommodationOffersSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": siteUrl + "/accommodation/#stay-offers",
    url: siteUrl + "/accommodation/",
    numberOfItems: stays.length,
    name: "Farmers Son Resort accommodation tariffs",
    itemListElement: stays.map((stay, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Offer",
        url: `${siteUrl}/accommodation/#${stay.id}`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: stay.price,
          priceCurrency: "INR",
          unitText: "per person per day",
        },
        itemOffered: {
          "@type": "Service",
          name: stay.name,
          serviceType: "Resort accommodation",
          provider: { "@id": `${siteUrl}/#resort` },
        },
      },
    })),
  };
}
