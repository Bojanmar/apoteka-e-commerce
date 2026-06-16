export const siteConfig = {
  name: "Apoteka Kalitea Plus",
  alternateNames: ["Kalitea Plus", "Online apoteka Kalitea Plus"],
  title: "Apoteka Online Srbija - Lekovi i Suplementi | Apoteka Kalitea Plus",
  description:
    "Online apoteka Kalitea Plus za vitamine, suplemente, dermokozmetiku, negu, proizvode za mame i bebe i sigurnu porudžbinu uz podršku farmaceuta.",
  url: getSiteUrl(),
  phone: "+381 23 815 105",
  email: "apotekaronline@gmail.com",
  address: {
    streetAddress: "Kosut Lajosa 14a",
    addressLocality: "Nova Crnja",
    addressCountry: "RS",
  },
};

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://apotekar-online.rs").replace(/\/$/, "");
}

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function truncateMeta(value: string, maxLength = 155) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trim()}...`;
}

export function pharmacyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    "@id": `${siteConfig.url}/#pharmacy`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl("/logo-transparent.png"),
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    priceRange: "RSD",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/proizvodi?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
