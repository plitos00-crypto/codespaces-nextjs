import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { PAGES, getPageContent } from "../../../lib/pages";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";
import Icon from "../../../components/Icons";
import carHero from "../../../lib/car-hero.json";
import FleetGrid from "../../../components/FleetGrid";
import { FLEET } from "../../../lib/fleet";
import { getFleetUi } from "../../../lib/fleet-ui";
import fleetImages from "../../../lib/fleet-images.json";

export const dynamicParams = false;

const pad = (n) => String(n).padStart(2, "0");
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };

export function generateStaticParams() {
  return locales.flatMap((lang) => PAGES.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !PAGES.some((p) => p.slug === slug)) return {};
  const m = getPageContent(lang).pages[slug].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}/${slug}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/${slug}`])), "x-default": `/fr/${slug}` },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      type: "website",
      siteName: "BE HERITAGE",
      url: `/${lang}/${slug}`,
      locale: LOCALES[lang],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "BE HERITAGE - Marrakech" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arch({ src, wide }) {
  return (
    <div className={`relative mx-auto w-full overflow-hidden border border-champagne/50 bg-bordeaux-dark ${wide && src ? "aspect-[4/3] max-w-xl shadow-[0_40px_70px_-30px_rgba(0,0,0,0.8)]" : "aspect-[3/4] max-w-sm rounded-t-full"}`}>
      {src ? (
        <Image src={src} alt="" fill priority sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
      ) : (
        <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="pg-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#14060d" />
              <stop offset="0.5" stopColor="#7a1f3d" />
              <stop offset="0.75" stopColor="#e6d0a1" />
              <stop offset="1" stopColor="#e6d0a1" />
            </linearGradient>
          </defs>
          <rect width="300" height="400" fill="url(#pg-sky)" />
          <circle cx="150" cy="250" r="46" fill="#f4ead2" />
          <path d="M0 290 C 60 262, 130 282, 190 290 S 270 274, 300 262 L300 400 L0 400 Z" fill="#5a1530" />
          <path d="M0 335 C 70 305, 140 332, 200 342 S 275 322, 300 312 L300 400 L0 400 Z" fill="#2e0a19" />
          <path d="M0 375 C 80 350, 160 376, 230 378 S 285 366, 300 360 L300 400 L0 400 Z" fill="#14060d" />
        </svg>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
      {wide && src ? <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-champagne/30" /> : null}
    </div>
  );
}

function CarStage({ src, w, h, ghost, label, price, note }) {
  return (
    <div className="relative mx-auto w-full max-w-2xl pb-10 lg:-mr-12 lg:max-w-none">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[46%] h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_50%_50%,rgba(230,208,161,0.26)_0%,rgba(122,31,61,0.5)_38%,transparent_68%)]" />
      <p aria-hidden="true" className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-none tracking-[0.04em] text-transparent [-webkit-text-stroke:1px_rgba(230,208,161,0.28)]">
        {ghost}
      </p>
      <div aria-hidden="true" className="absolute bottom-[14%] left-[8%] right-[8%] h-8 rounded-[50%] bg-black/70 blur-2xl" />
      <div aria-hidden="true" className="absolute bottom-[2%] left-[0%] right-[0%] h-[26%] rounded-[50%] bg-[radial-gradient(ellipse_at_50%_50%,rgba(230,208,161,0.26),rgba(122,31,61,0.28)_45%,transparent_72%)]" />
      <div aria-hidden="true" className="absolute bottom-[12.5%] left-[13%] right-[13%] h-3 rounded-[50%] bg-black/90 blur-md" />
      <div className="relative">
        <div aria-hidden="true" className="car-reflect pointer-events-none absolute left-0 top-full w-full opacity-60 blur-[1.5px]" style={{ transform: "scaleY(-1)", WebkitMaskImage: "linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.4))", maskImage: "linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.4))" }}>
          <Image src={src} alt="" width={w} height={h} loading="lazy" sizes="(min-width: 1024px) 680px, 94vw" className="h-auto w-full" />
        </div>
        <Image src={src} alt="" width={w} height={h} priority sizes="(min-width: 1024px) 680px, 94vw" className="car-in relative h-auto w-full" style={{ filter: "drop-shadow(0 -1px 1px rgba(230,208,161,0.4)) drop-shadow(0 30px 40px rgba(0,0,0,0.55))" }} />
      </div>
      {price ? (
        <div className="absolute bottom-0 left-4 bg-bordeaux px-6 py-4 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] sm:left-10">
          {label ? <p className="text-[10px] uppercase tracking-[0.35em] text-champagne/80">{label}</p> : null}
          <p className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl text-champagne">{price}</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/75">{note}</span>
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default async function ServicePage({ params }) {
  const { lang, slug } = await params;
  const def = PAGES.find((p) => p.slug === slug);
  if (!hasLocale(lang) || !def) notFound();

  const dict = await getDictionary(lang);
  const { ui, pages } = getPageContent(lang);
  const p = pages[slug];

  const included = def.sahara ? dict.sahara.includes : p.includes;
  const noPrice = slug === "car-rental-marrakech";
  const price = noPrice ? null : def.sahara ? dict.sahara.price : p.price;
  const priceNote = def.sahara ? dict.sahara.priceNote : p.priceNote;
  const priceLabel = def.sahara || noPrice ? null : p.priceLabel;
  const message = `${dict.contact.message} ${p.title}`;
  const others = PAGES.filter((x) => x.slug !== slug);
  const wideHero = slug === "car-rental-marrakech" && Boolean(carHero.src);

  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.title,
        description: p.meta.description,
        serviceType: p.nav,
        url: `${base}/${lang}/${slug}`,
        areaServed: { "@type": "City", name: "Marrakech" },
        provider: { "@id": `${base}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: `${base}/${lang}` },
          { "@type": "ListItem", position: 2, name: p.nav, item: `${base}/${lang}/${slug}` },
        ],
      },
      ...(p.faq && p.faq.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${base}/${lang}/${slug}#faq`,
              mainEntity: p.faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  };

  const outline =
    "inline-flex min-h-12 w-full items-center justify-center gap-3 whitespace-nowrap border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]"
        />
        <div className={`relative mx-auto grid max-w-6xl items-center gap-14 ${wideHero ? "lg:grid-cols-[1fr_1fr]" : "lg:grid-cols-[1.2fr_0.8fr]"}`}>
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={`/${lang}`} className="transition-colors hover:text-champagne">
                    {ui.home}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-champagne">
                  {p.nav}
                </li>
              </ol>
            </nav>
            <p className="mt-8 flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
              <span aria-hidden="true" className="h-px w-10 bg-champagne" />
              {p.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-[length:clamp(2.1rem,4.2vw,3.9rem)] leading-[1.05] tracking-[-0.02em]">
              {p.title}
            </h1>
            <p className="mt-4 font-display text-xl italic text-champagne/90">{p.subtitle}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{p.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <CtaButton message={message} className="min-h-12 w-full whitespace-nowrap sm:w-auto">
                {ui.whatsapp}
              </CtaButton>
              <Link href={`/${lang}#booking`} className={outline}>
                {ui.form}
              </Link>
            </div>
          </div>
          {wideHero ? (
            <CarStage src={carHero.src} w={carHero.w} h={carHero.h} ghost={p.nav} label={null} price={null} note={null} />
          ) : (
            <Arch src={def.image} />
          )}
        </div>
      </section>

      {p.cards ? (
        <section className="bg-champagne-light/35 px-6 py-24">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {p.cards.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.1} className="h-full">
                <article className="flex h-full flex-col border border-champagne/60 bg-white transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.35)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-bordeaux-dark">
                    <Image src={`/images/pages/${c.img}.webp`} alt="" fill loading="lazy" sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="font-display text-2xl">{c.title}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-bordeaux">{c.tag}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/65">{c.text}</p>
                    <CtaButton variant="dark" message={`${dict.contact.message} ${c.title} - ${c.tag}`} className="mt-7 min-h-12 w-full">
                      {ui.whatsapp}
                    </CtaButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* Points forts */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl">{ui.highlights}</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {p.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.1} className="h-full">
                <article className="h-full border border-champagne/60 bg-white p-8 transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.35)]">
                  <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-display text-2xl">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{h.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {slug === "car-rental-marrakech" ? (
        <section id="fleet" className="scroll-mt-20 bg-champagne-light/35 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-10 max-w-2xl">
              <h2 className="font-display text-3xl md:text-5xl">{getFleetUi(lang).title}</h2>
              <p className="mt-4 text-ink/65">{getFleetUi(lang).text}</p>
            </Reveal>
            <FleetGrid cars={FLEET} have={fleetImages.ids} ui={getFleetUi(lang)} lang={lang} message={dict.contact.message} />
          </div>
        </section>
      ) : null}

      {/* Inclus + prix */}
      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl">{p.includesTitle}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {included.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-ink/80">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bordeaux/40 text-bordeaux"
                  >
                    <Check />
                  </span>
                  <span className="pt-1">{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mx-auto max-w-md bg-bordeaux p-2 shadow-[0_40px_70px_-30px_rgba(122,31,61,0.75)]">
              <div className="border border-champagne/50 px-8 py-12 text-center text-white">
                {priceLabel ? (
                  <p className="text-[11px] uppercase tracking-[0.4em] text-champagne/80">{priceLabel}</p>
                ) : null}
                {price ? (
                  <>
                    <p className="mt-3 font-display text-6xl leading-none text-champagne">{price}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/70">{priceNote}</p>
                  </>
                ) : (
                  noPrice ? null : <p className="font-display text-3xl text-champagne">{ui.onRequest}</p>
                )}
                <CtaButton message={message} className="mt-9 min-h-12 w-full">
                  {ui.whatsapp}
                </CtaButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-center font-display text-3xl md:text-5xl">{ui.faq}</h2>
          </Reveal>
          <div className="mt-12 border-t border-champagne">
            {p.faq.map((item) => (
              <details key={item.q} className="group border-b border-champagne">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden="true" className="relative block h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45">
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-bordeaux" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-bordeaux" />
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-sm leading-relaxed text-ink/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* A decouvrir aussi */}
      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl">{ui.also}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((o, i) => {
              const op = pages[o.slug];
              return (
                <Reveal key={o.slug} delay={i * 0.1} className="h-full">
                  <Link
                    href={`/${lang}/${o.slug}`}
                    className="group flex h-full flex-col justify-between gap-8 border border-champagne/60 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.3em] text-bordeaux">{op.eyebrow}</p>
                      <h3 className="mt-3 font-display text-2xl">{op.nav}</h3>
                      <p className="mt-2 text-sm text-ink/65">{op.subtitle}</p>
                    </div>
                    <span className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-bordeaux">
                      {ui.discover}
                      <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Appel a l'action */}
      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]"
        />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{ui.ctaTitle}</h2>
          <p className="mt-5 text-white/75">{ui.ctaText}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={message} className="min-h-12 w-full sm:w-auto">
              {ui.whatsapp}
            </CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>
              {ui.form}
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
