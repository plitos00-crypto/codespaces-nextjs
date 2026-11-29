import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { RESTO } from "../../../lib/resto";
import gallery from "../../../lib/resto-gallery.json";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";
import EventsGallery from "../../../components/EventsGallery";

const SLUG = "restaurants";
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };
const pad = (n) => String(n).padStart(2, "0");
const items = (gallery && gallery.items) || [];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = RESTO[lang].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${lang}/${SLUG}`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/${SLUG}`])), "x-default": `/fr/${SLUG}` } },
    openGraph: { title: m.title, description: m.description, type: "website", siteName: "BE HERITAGE", url: `/${lang}/${SLUG}`, locale: LOCALES[lang], images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

export default async function RestaurantsPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = RESTO[lang];
  const msg = `${dict.contact.message} ${c.title}`;
  const cover = items[0];
  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: c.title, description: c.meta.description, serviceType: "Restaurant reservation assistance", url: `${base}/${lang}/${SLUG}`, areaServed: { "@type": "City", name: "Marrakech" }, provider: { "@type": "TravelAgency", name: siteConfig.name, url: base, telephone: siteConfig.phone } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: c.ui.home, item: `${base}/${lang}` },
        { "@type": "ListItem", position: 2, name: c.nav, item: `${base}/${lang}/${SLUG}` },
      ] },
    ],
  };
  const outline = "inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";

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
              <CtaButton message={msg} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{c.cta}</CtaButton>
              <Link href={`/${lang}#booking`} className={outline}>{c.ui.form}</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full border border-champagne/50 bg-gradient-to-b from-bordeaux-dark via-bordeaux to-ink">
            {cover ? <Image src={cover.f} alt="" fill priority sizes="(min-width: 1024px) 380px, 80vw" className="object-cover" /> : null}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal><h2 className="text-center font-display text-3xl md:text-5xl">{c.infoTitle}</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.info.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.1} className="h-full">
                <article className="h-full border border-champagne/60 p-8 transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.35)]">
                  <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-display text-2xl">{x.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{x.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal><h2 className="text-center font-display text-3xl md:text-5xl">{c.stepsTitle}</h2></Reveal>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1}>
                <li className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-champagne bg-white font-display text-xl text-bordeaux shadow-[0_10px_30px_-12px_rgba(122,31,61,0.45)]">{pad(i + 1)}</span>
                  <h3 className="mt-6 font-display text-2xl">{s.t}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink/70">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {items.length ? (
        <section id="gallery" className="scroll-mt-20 bg-white px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12 max-w-2xl">
              <h2 className="font-display text-3xl md:text-5xl">{c.galleryTitle}</h2>
              <p className="mt-4 text-ink/65">{c.galleryText}</p>
            </Reveal>
            <EventsGallery items={items} labels={{ more: c.ui.more, close: c.ui.close, prev: c.ui.prev, next: c.ui.next, open: c.ui.open, alt: c.ui.alt, title: c.galleryTitle }} />
          </div>
        </section>
      ) : null}

      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{c.ctaTitle}</h2>
          <p className="mt-5 text-white/75">{c.ctaText}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={msg} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{c.cta}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{c.ui.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
