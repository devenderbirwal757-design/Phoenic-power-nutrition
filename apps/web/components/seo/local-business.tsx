import { business } from "@/data/business";

const schema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: business.name,
  description: business.description,
  url: business.siteUrl,
  telephone: business.phoneInternational,
  image: `${business.siteUrl}/icon.png`,
  logo: `${business.siteUrl}/icon.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bhapra Road",
    addressLocality: "Samalkha",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 00:00-24:00",
  sameAs: [business.instagram.href, business.facebook.href].filter((href): href is string => Boolean(href)),
};

export function LocalBusinessJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
