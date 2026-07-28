// Single source of truth for SEO / structured data.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://jaincodecor.com"
).replace(/\/$/, "");

export const BUSINESS = {
  name: "Jainco Decor",
  legalName: "Jain Enterprises",
  gstin: "07AZYPK0127D1ZE",
  phone: "+91-9891521784",
  altPhone: "+91-9818138951",
  email: "jaincodecor@gmail.com",
  logo: `${SITE_URL}/assets/jainco-logo-transparent.png`,
  founded: "2007",
  address: {
    street: "2949-B/41 Beadon Pura, Karol Bagh",
    city: "New Delhi",
    region: "DL",
    postalCode: "110005",
    country: "IN",
  },
  geo: { lat: 28.6510316, lng: 77.1870799 },
  sameAs: [
    "https://www.instagram.com/jaincodecor",
    "https://www.facebook.com/jaincodecor",
  ],
};

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    logo: BUSINESS.logo,
    foundingDate: BUSINESS.founded,
    taxID: BUSINESS.gstin,
    sameAs: BUSINESS.sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phone,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  };
}

export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    image: BUSINESS.logo,
    url: SITE_URL,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    priceRange: "₹₹",
    taxID: BUSINESS.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: BUSINESS.sameAs,
    areaServed: "IN",
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BUSINESS.name,
    url: SITE_URL,
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

// Honest Product structured data — no invented ratings.
export function productLd(p: {
  name: string;
  slug: string;
  images: string[];
  description?: string;
  sku?: string;
  category?: string;
  lowerPrice?: number;
  upperPrice?: number;
}) {
  const hasPrice = p.lowerPrice != null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: p.images,
    ...(p.description ? { description: p.description } : {}),
    ...(p.sku ? { sku: p.sku } : {}),
    ...(p.category ? { category: p.category } : {}),
    brand: { "@type": "Brand", name: BUSINESS.name },
    manufacturer: { "@type": "Organization", name: BUSINESS.legalName },
    url: `${SITE_URL}/products/${p.slug}`,
    ...(hasPrice
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: p.lowerPrice,
            highPrice: p.upperPrice ?? p.lowerPrice,
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: BUSINESS.legalName },
          },
        }
      : {}),
  };
}
