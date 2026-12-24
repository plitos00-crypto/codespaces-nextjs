import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { LUXURY } from "../../../lib/luxury-transport";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";

const SLUG = "luxury-transport-morocco";
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };
const PICS = ["vip-1b", "vip-2", "vip-3b", "vip-4", "vip-5"];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = LUXURY[lang].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    robots: { index: true, follow: true },
    alternates: { canonical: `/${lang}/${SLUG}`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/${SLUG}`])), "x-default": `/fr/${SLUG}` } },
    openGraph: { title: m.title, description: m.description, type: "website", siteName: "BE HERITAGE", url: `/${lang}/${SLUG}`, locale: LOCALES[lang], images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

export default async function LuxuryTransportPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const u = LUXURY[lang];
  const message = `${dict.contact.message} ${u.title}`;
  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: u.title, description: u.meta.description, serviceType: "Luxury chauffeur transport", url: `${base}/${lang}/${SLUG}`, areaServed: [{ "@type": "City", name: "Marrakech" }, { "@type": "Country", name: "Morocco" }], provider: { "@id": `${base}/#organization` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: u.home, item: `${base}/${lang}` },
        { "@type": "ListItem", position: 2, name: u.nav, item: `${base}/${lang}/${SLUG}` },
      ] },
    ],
  };
  const outline = "inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";
  const pic = (id, sizes, priority) => (
    <Image src={`/images/pages/${id}.webp`} alt="" fill priority={priority} loading={priority ? undefined : "lazy"} sizes={sizes} className="object-cover" />
  );

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:pb-24 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={`/${lang}`} className="transition-colors hover:text-champagne">{u.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-champagne">{u.nav}</li>
            </ol>
          </nav>
          <p className="mt-8 flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
            <span aria-hidden="true" className="h-px w-10 bg-champagne" />
            {u.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[length:clamp(2.2rem,5vw,4.6rem)] leading-[1.05] tracking-[-0.02em]">{u.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{u.paras[0]}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <CtaButton message={message} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{u.whatsapp}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{u.form}</Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden bg-bordeaux-dark">{pic(PICS[0], "(min-width: 1152px) 1100px, 100vw", false)}</div>
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {PICS.slice(1).map((id) => (
                <div key={id} className="relative aspect-[4/3] overflow-hidden bg-bordeaux-dark">{pic(id, "(min-width: 768px) 270px, 50vw", false)}</div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-16 max-w-3xl">
            {u.paras.slice(1).map((t) => (
              <p key={t} className="mb-6 text-lg leading-relaxed text-ink/75">{t}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{u.ctaTitle}</h2>
          <p className="mt-5 text-white/75">{u.ctaText}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={message} className="min-h-12 w-full sm:w-auto">{u.whatsapp}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{u.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
