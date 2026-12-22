export const dynamic = "force-static";

import { siteConfig } from "../lib/config";
import { locales } from "../lib/i18n";
import { PAGES } from "../lib/pages";

export default function sitemap() {
  const base = siteConfig.url.replace(/\/$/, "");
  const suffixes = ["", "/events", "/moroccan-living", "/lifestyle-management", "/private-aviation", "/restaurants", "/hotels", "/hammam", "/circuit-vtt-haut-atlas", "/balade-cheval-agafay", "/parapente-marrakech", "/imperial-cities-tour", "/luxury-transport-morocco", "/about", "/privacy-policy", "/legal-notice", ...PAGES.map((p) => `/${p.slug}`)];
  return suffixes.flatMap((suffix) =>
    locales.map((lang) => ({
      url: `${base}/${lang}${suffix}`,
      lastModified: new Date(),
      priority: suffix ? 0.8 : 1,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}${suffix}`])),
      },
    }))
  );
}
