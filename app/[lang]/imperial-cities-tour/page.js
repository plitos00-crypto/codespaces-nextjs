import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { CITIES, CITIES_INTRO, CITIES_NOTE } from "../../../lib/experiences-b";
import { FR_B } from "../../../lib/exp-fr-b";
import { ES_B } from "../../../lib/exp-es-b";
import { IMPERIAL } from "../../../lib/imperial-cities";
import expImages from "../../../lib/exp-images.json";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";

const SLUG = "imperial-cities-tour";
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = IMPERIAL[lang].meta;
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

export default async function ImperialCitiesPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const u = IMPERIAL[lang];
  const T = lang === "fr" ? FR_B : lang === "es" ? ES_B : null;
  const CIT = CITIES.map((c) => ({ ...c, ...(T ? T.cities[c.name] : {}) }));
  const intro = T ? T.citiesIntro : CITIES_INTRO;
  const note = T ? T.citiesNote : CITIES_NOTE;
  const have = expImages.ids;
  const photo = (id) =>
    have.includes(id) ? (
      <Image src={`/images/exp/${id}.webp`} alt="" fill loading="lazy" sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
    ) : (
      <div className="absolute inset-0 bg-gradient-to-br from-bordeaux-dark via-bordeaux to-bordeaux-dark" />
    );
  const msg = (x) => `${dict.contact.message} ${x}`;
  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: u.title, description: u.meta.description, serviceType: "Guided city tours", url: `${base}/${lang}/${SLUG}`, areaServed: CITIES.map((c) => ({ "@type": "City", name: c.name })), provider: { "@id": `${base}/#organization` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: u.home, item: `${base}/${lang}` },
        { "@type": "ListItem", position: 2, name: u.exp, item: `${base}/${lang}/experiences` },
        { "@type": "ListItem", position: 3, name: u.nav, item: `${base}/${lang}/${SLUG}` },
      ] },
    ],
  };
  const outline = "inline-flex min-h-12 w-full items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";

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
              <li><Link href={`/${lang}/experiences`} className="transition-colors hover:text-champagne">{u.exp}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-champagne">{u.nav}</li>
            </ol>
          </nav>
          <p className="mt-8 flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
            <span aria-hidden="true" className="h-px w-10 bg-champagne" />
            {u.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[length:clamp(2.2rem,5vw,4.6rem)] leading-[1.05] tracking-[-0.02em]">{u.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{intro}</p>
        </div>
      </section>

      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            {CIT.map((c) => (
              <article key={c.name} className="flex h-full flex-col border border-champagne/60 bg-white p-8">
                <div className="relative -mx-8 -mt-8 mb-6 aspect-[16/9] overflow-hidden bg-bordeaux-dark">{photo(c.name.toLowerCase())}</div>
                <h2 className="font-display text-3xl text-bordeaux">{c.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{c.intro}</p>
                <ul className="mt-6 flex-1 space-y-4 border-t border-champagne pt-6">
                  {c.items.map(([k, t]) => (
                    <li key={k} className="text-sm leading-relaxed text-ink/75">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-bordeaux">{k}</span>
                      {t}
                    </li>
                  ))}
                </ul>
                <CtaButton variant="dark" message={msg(`${u.cities}: ${c.name}`)} className="mt-7 min-h-12 w-full sm:w-auto">{u.ask}</CtaButton>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/55">{note}</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{u.ctaTitle}</h2>
          <p className="mt-5 text-white/75">{u.ctaText}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={dict.contact.general} className="min-h-12 w-full sm:w-auto">{u.cta}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{u.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
