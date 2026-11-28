import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { LIFE } from "../../../lib/lifestyle";
import images from "../../../lib/lifestyle-images.json";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";

const SLUG = "lifestyle-management";
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };
const pad = (n) => String(n).padStart(2, "0");
const have = (images && images.ids) || [];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = LIFE[lang].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${lang}/${SLUG}`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/${SLUG}`])), "x-default": `/fr/${SLUG}` } },
    openGraph: { title: m.title, description: m.description, type: "website", siteName: "BE HERITAGE", url: `/${lang}/${SLUG}`, locale: LOCALES[lang], images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

function Photo({ id, sizes, priority }) {
  if (have.includes(id)) {
    return <Image src={`/images/lifestyle/${id}.webp`} alt="" fill priority={priority} loading={priority ? undefined : "lazy"} sizes={sizes} className="object-cover" />;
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

function Head({ eyebrow, title, text, dark }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className={`flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] ${dark ? "text-champagne" : "text-bordeaux"}`}>
        <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
        {eyebrow}
        <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
      </p>
      <h2 className="mt-5 font-display text-4xl leading-[1.05] md:text-6xl">{title}</h2>
      {text ? <p className={`mt-5 ${dark ? "text-white/65" : "text-ink/65"}`}>{text}</p> : null}
    </Reveal>
  );
}

export default async function LifestylePage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = LIFE[lang];
  const msg = (x) => `${dict.contact.message} ${x}`;
  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: c.title, description: c.meta.description, url: `${base}/${lang}/${SLUG}`, areaServed: { "@type": "Country", name: "Morocco" }, provider: { "@type": "TravelAgency", name: siteConfig.name, url: base, telephone: siteConfig.phone } },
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
              <CtaButton message={msg(c.title)} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{c.cta}</CtaButton>
              <Link href={`/${lang}#booking`} className={outline}>{c.ui.form}</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full border border-champagne/50 bg-bordeaux-dark">
            <Photo id="hero" priority sizes="(min-width: 1024px) 380px, 80vw" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal><h2 className="text-center font-display text-3xl md:text-5xl">{c.philoTitle}</h2></Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {c.philo.map((t, i) => (
              <Reveal key={t} delay={i * 0.1}>
                <div className="border-t border-champagne pt-6">
                  <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                  <p className="mt-3 leading-relaxed text-ink/75">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Head eyebrow={c.eyebrow} title={c.conciergeTitle} text={c.conciergeText} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.concierge.map((it, i) => (
              <Reveal key={it.id} delay={(i % 3) * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden bg-white ring-1 ring-champagne/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.4)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-bordeaux-dark">
                    <Photo id={it.id} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                    <span className="absolute left-5 top-4 font-display text-sm tracking-[0.2em] text-champagne">{pad(i + 1)}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl">{it.t}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{it.d}</p>
                    {it.id === "events" ? (
                      <Link href={`/${lang}/events`} className="mt-5 inline-flex min-h-12 w-full items-center justify-center bg-bordeaux px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-bordeaux-dark sm:w-auto">{c.ui.more}</Link>
                    ) : (
                      <>
                        <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-bordeaux">{c.quote}</p>
                        <CtaButton variant="dark" message={msg(it.t)} className="mt-3 min-h-12 w-full sm:w-auto">{c.ui.ask}</CtaButton>
                      </>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink px-6 py-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(122,31,61,0.4),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl">
          <Head dark eyebrow={c.eyebrow} title={c.ftTitle} text={c.ftText} />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {c.ft.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <article className="text-center">
                  <div className="relative mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-full ring-1 ring-champagne/60">
                    <Photo id={p.id} sizes="220px" />
                  </div>
                  <h3 className="mt-7 font-display text-2xl text-champagne">{p.t}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/70">{p.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Head eyebrow={c.eyebrow} title={c.limoTitle} text={c.limoText} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.strengths.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08} className="h-full">
                <article className="h-full border border-champagne/60 p-7 transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.35)]">
                  <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-display text-2xl">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{s.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal><h3 className="mt-20 text-center font-display text-3xl text-bordeaux md:text-4xl">{c.driversTitle}</h3></Reveal>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {c.drivers.map((d) => (
              <li key={d.t} className="flex gap-4 border-b border-champagne pb-6">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-bordeaux" />
                <span className="text-sm leading-relaxed text-ink/75"><span className="block font-display text-xl text-ink">{d.t}</span>{d.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Head eyebrow={c.eyebrow} title={c.workTitle} text={c.workText} />
          <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4">
            {c.steps.map((s, i) => (
              <Reveal key={s} delay={(i % 4) * 0.08}>
                <li className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-champagne bg-white font-display text-xl text-bordeaux shadow-[0_10px_30px_-12px_rgba(122,31,61,0.45)]">{pad(i + 1)}</span>
                  <p className="mt-4 font-display text-lg leading-snug">{s}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{c.ctaTitle}</h2>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={msg(c.title)} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{c.cta}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{c.ui.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
