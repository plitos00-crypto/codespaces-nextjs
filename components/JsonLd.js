import { siteConfig as c } from "../lib/config";

export const orgId = () => `${c.url.replace(/\/$/, "")}/#organization`;

export default function JsonLd() {
  const base = c.url.replace(/\/$/, "");
  const data = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": orgId(),
    name: c.name,
    legalName: c.legalName,
    url: base,
    logo: `${base}/icon.png`,
    image: `${base}/og.jpg`,
    telephone: c.phone,
    email: c.email,
    founder: { "@type": "Person", name: c.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address,
      addressLocality: "Marrakech",
      postalCode: "40000",
      addressCountry: "MA",
    },
    areaServed: [
      { "@type": "City", name: "Marrakech" },
      { "@type": "Country", name: "Morocco" },
    ],
    hasMap: c.googleMapsUrl,
    sameAs: [c.instagram, c.facebook, c.googleMapsUrl].filter(Boolean),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
