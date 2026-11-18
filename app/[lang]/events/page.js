import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { getEventsContent } from "../../../lib/events-content";
import gallery from "../../../lib/events-gallery.json";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";
import EventsGallery from "../../../components/EventsGallery";

const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };
const items = (gallery && gallery.items) || [];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getEventsContent(lang).meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}/events`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/events`])), "x-default": "/fr/events" },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      type: "website",
      siteName: "BE HERITAGE",
      url: `/${lang}/events`,
      locale: LOCALES[lang],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "BE HERITAGE - Marrakech" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

export default async function EventsPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const c = getEventsContent(lang);
  const ui = c.ui;
  const message = `${dict.contact.message} ${c.eyebrow}`;
  const cover = items[0];

  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.eyebrow,
        description: c.meta.description,
        serviceType: "Event planning",
        url: `${base}/${lang}/events`,
        areaServed: { "@type": "City", name: "Marrakech" },
        provider: { "@type": "TravelAgency", name: siteConfig.name, url: base, telephone: siteConfig.phone },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: `${base}/${lang}` },
          { "@type": "ListItem", position: 2, name: dict.nav.events, item: `${base}/${lang}/events` },
        ],
      },
    ],
  };

  const outline =
    "inline-flex min-h-12 w-full items-center justify-center gap-3 border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={`/${lang}`} className="transition-colors hover:text-champagne">{ui.home}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-champagne">{dict.nav.events}</li>
              </ol>
            </nav>
            <p className="mt-8 flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
              <span aria-hidden="true" className="h-px w-10 bg-champagne" />
              {c.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-[length:clamp(2.2rem,4.8vw,4.4rem)] leading-[1.05] tracking-[-0.02em]">{c.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{c.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <CtaButton message={message} className="min-h-12 w-full sm:w-auto">{c.cta}</CtaButton>
              {items.length ? (
                <a href="#gallery" className={outline}>{ui.seeGallery}</a>
              ) : (
                <Link href={`/${lang}#booking`} className={outline}>{ui.form}</Link>
              )}
            </div>
          </div>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full border border-champagne/50 bg-gradient-to-b from-bordeaux-dark via-bordeaux to-ink">
            {cover ? (
              <Image src={cover.f} alt="" fill priority sizes="(min-width: 1024px) 380px, 80vw" className="object-cover" />
            ) : null}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Presentation */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/80">{c.about}</p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-champagne pt-8">
              {ui.stats.map((s) => (
                <div key={s.l}>
                  <p className="font-display text-5xl text-bordeaux">{s.v}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-ink/60">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl leading-tight md:text-5xl">{c.planTitle}</h2>
            {c.plan.map((t) => (
              <p key={t} className="mt-6 leading-relaxed text-ink/70">{t}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Galerie */}
      {items.length ? (
        <section id="gallery" className="scroll-mt-20 bg-champagne-light/35 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12 max-w-2xl">
              <h2 className="font-display text-3xl md:text-5xl">{ui.gallery}</h2>
              <p className="mt-4 text-ink/65">{ui.galleryText}</p>
            </Reveal>
            <EventsGallery
              items={items}
              labels={{ more: ui.more, close: ui.close, prev: ui.prev, next: ui.next, open: ui.open, alt: ui.alt, title: ui.gallery }}
            />
          </div>
        </section>
      ) : null}

      {/* Fondateur */}
      <section className="relative overflow-hidden bg-ink px-6 py-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_100%,rgba(122,31,61,0.4),transparent_60%)]" />
        <Reveal className="relative mx-auto max-w-3xl text-center">
          <div aria-hidden="true" className="mx-auto mb-8 h-px w-16 bg-champagne/60" />
          <h2 className="font-display text-3xl leading-tight text-champagne md:text-5xl">{c.founderTitle}</h2>
          {c.founder.map((t) => (
            <p key={t} className="mt-6 leading-relaxed text-white/75">{t}</p>
          ))}
        </Reveal>
      </section>

      {/* Appel a l'action */}
      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{c.ctaTitle}</h2>
          <p className="mt-5 text-white/75">{c.ctaText}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={message} className="min-h-12 w-full sm:w-auto">{c.cta}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{ui.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
