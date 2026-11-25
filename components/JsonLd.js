import { siteConfig as c } from "../lib/config";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: c.name,
    url: c.url,
    telephone: c.phone,
    email: c.email,
    legalName: c.legalName,
    founder: { "@type": "Person", name: c.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address,
      addressLocality: "Marrakech",
      postalCode: "40000",
      addressCountry: "MA",
    },
    sameAs: [c.instagram, c.facebook],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
