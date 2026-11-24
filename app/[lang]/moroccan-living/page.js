import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { LIVING } from "../../../lib/living";
import living from "../../../lib/living-images.json";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";

const SLUG = "moroccan-living";
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };
const pad = (n) => String(n).padStart(2, "0");
const have = (living && living.ids) || [];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = LIVING[lang].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}/${SLUG}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/${SLUG}`])), "x-default": `/fr/${SLUG}` },
    },
    openGraph: { title: m.title, description: m.description, type: "website", siteName: "BE HERITAGE", url: `/${lang}/${SLUG}`, locale: LOCALES[lang], images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

function Photo({ id, sizes, priority }) {
  if (have.includes(id)) {
    return <Image src={`/images/living/${id}.webp`} alt="" fill priority={priority} loading={priority ? undefined : "lazy"} sizes={sizes} className="object-cover" />;
  }
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-bordeaux-dark via-bordeaux to-bordeaux-dark">
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="h-full w-full opacity-30">
        <path d="M28 100V56a22 22 0 0 1 44 0v44" fill="none" stroke="#e6d0a1" strokeWidth="0.5" />
        <path d="M37 100V58a13 13 0 0 1 26 0v42" fill="none" stroke="#e6d0a1" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

export default async function LivingPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = LIVING[lang];
  const msg = (x) => `${dict.contact.message} ${x}`;
  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: c.title, description: c.meta.description, url: `${base}/${lang}/${SLUG}`, areaServed: { "@type": "City", name: "Marrakech" }, provider: { "@type": "TravelAgency", name: siteConfig.name, url: base, telephone: siteConfig.phone } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: c.ui.home, item: `${base}/${lang}` },
        { "@type": "ListItem", position: 2, name: c.nav, item: `${base}/${lang}/${SLUG}` },
      ] },
    ],
  };
  const outline = "inline-flex min-h-12 w-full items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href={`/${lang}`} className="transition-colors hover:text-champagne">{c.ui.home}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-champagne">{c.nav}</li>
              </ol>
            </nav>
            <p className="mt-8 flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
              <span aria-hidden="true" className="h-px w-10 bg-champagne" />
              {c.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-[length:clamp(2.1rem,4.6vw,4.2rem)] leading-[1.05] tracking-[-0.02em]">{c.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{c.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <CtaButton message={msg(c.title)} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{c.cta}</CtaButton>
              <Link href={`/${lang}#booking`} className={`${outline} whitespace-nowrap`}>{c.ui.form}</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full border border-champagne/50 bg-bordeaux-dark">
            <Photo id="hero" priority sizes="(min-width: 1024px) 380px, 80vw" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2">
            {c.items.map((it, i) => (
              <Reveal key={it.id} delay={(i % 2) * 0.1} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden bg-white ring-1 ring-champagne/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.4)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-bordeaux-dark">
                    <Photo id={it.id} sizes="(min-width: 640px) 45vw, 100vw" />
                    <span className="absolute left-5 top-4 font-display text-sm tracking-[0.2em] text-champagne">{pad(i + 1)}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h2 className="font-display text-2xl md:text-3xl">{it.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{it.text}</p>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-bordeaux">{c.quote}</p>
                    <CtaButton variant="dark" message={msg(it.title)} className="mt-4 min-h-12 w-full sm:w-auto">{c.ui.ask}</CtaButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-16 max-w-3xl text-center">
            <p className="font-display text-2xl leading-relaxed text-bordeaux md:text-3xl">{c.closing}</p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl leading-tight md:text-5xl">{c.ctaTitle}</h2>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={msg(c.title)} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{c.cta}</CtaButton>
            <Link href={`/${lang}#booking`} className={`${outline} whitespace-nowrap`}>{c.ui.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
