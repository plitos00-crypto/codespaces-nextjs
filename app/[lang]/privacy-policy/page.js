import { notFound } from "next/navigation";
import { locales, hasLocale } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { LABELS } from "../../../lib/legal";
import DocPage from "../../../components/DocPage";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = LABELS[lang].privacy + " | BE HERITAGE";
  return {
    metadataBase: new URL(siteConfig.url),
    title: t,
    alternates: { canonical: `/${lang}/privacy-policy`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/privacy-policy`])) },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <DocPage lang={lang} docKey="privacy" />;
}
