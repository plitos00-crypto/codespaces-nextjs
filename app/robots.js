export const dynamic = "force-static";

import { siteConfig } from "../lib/config";

export default function robots() {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
