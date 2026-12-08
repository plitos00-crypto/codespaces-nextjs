import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig as c } from "../../../lib/config";
import { ABOUT, LABELS } from "../../../lib/legal";
import { LIFE } from "../../../lib/lifestyle";
import { AV } from "../../../lib/aviation";
import { RESTO } from "../../../lib/resto";
import { HOTEL } from "../../../lib/hotels";
import { HAMMAM } from "../../../lib/hammam";
import { getPageContent } from "../../../lib/pages";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";

const hasFounder = fs.existsSync(path.join(process.cwd(), "public/images/founder.webp"));
const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/images/about.webp"));
const pad = (n) => String(n).padStart(2, "0");

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = ABOUT[lang].meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${lang}/about`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/about`])) },
    openGraph: { title: m.title, description: m.description, type: "website", siteName: "BE HERITAGE", url: `/${lang}/about`, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}

const siteConfig = c;

export default async function AboutPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const a = ABOUT[lang];
  const L = LABELS[lang];
  const p = getPageContent(lang).pages;
  const links = [
    ["events", dict.nav.events], ["lifestyle-management", LIFE[lang].nav], ["private-aviation", AV[lang].nav],
    ["car-rental-marrakech", p["car-rental-marrakech"].nav], ["hotels", HOTEL[lang].nav], ["restaurants", RESTO[lang].nav],
    ["hammam", HAMMAM[lang].nav], ["experiences", dict.nav.experiences],
  ];
  const outline = "inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href={`/${lang}`} className="transition-colors hover:text-champagne">{L.home}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-champagne">{a.eyebrow}</li>
              </ol>
            </nav>
            <p className="mt-8 flex items-center gap-4 font-display text-base italic text-champagne md:text-lg"><span aria-hidden="true" className="h-px w-10 bg-champagne" />{a.eyebrow}</p>
            <h1 className="mt-5 font-display text-[length:clamp(2.1rem,4.6vw,4.2rem)] leading-[1.05] tracking-[-0.02em]">{a.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{a.intro}</p>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full border border-champagne/50 bg-gradient-to-b from-bordeaux-dark via-bordeaux to-ink">
            {hasPhoto ? <Image src="/images/about.webp" alt="" fill priority sizes="(min-width: 1024px) 380px, 80vw" className="object-cover" /> : null}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal><h2 className="font-display text-3xl md:text-5xl">{a.storyTitle}</h2></Reveal>
          <Reveal delay={0.1}>{a.story.map((t) => <p key={t} className="mb-5 text-lg leading-relaxed text-ink/75">{t}</p>)}</Reveal>
        </div>
      </section>

      {hasFounder ? (
        <section className="bg-champagne-light/35 px-6 py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal>
              <div className="relative mx-auto aspect-[9/11] w-full max-w-sm overflow-hidden border border-champagne/60">
                <Image src="/images/founder.webp" alt={c.owner} fill sizes="(min-width: 768px) 360px, 80vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xs uppercase tracking-[0.4em] text-bordeaux">{a.founderCap}</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl">{c.owner}</h2>
              <p className="mt-3 font-display text-xl italic text-bordeaux">{a.founderRole}</p>
              <p className="mt-6 leading-relaxed text-ink/75">{a.story[0]}</p>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal><h2 className="text-center font-display text-3xl md:text-5xl">{a.valuesTitle}</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {a.values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="h-full">
                <article className="h-full border border-champagne/60 bg-white p-8">
                  <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-display text-2xl">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal><h2 className="font-display text-3xl md:text-5xl">{a.servicesTitle}</h2></Reveal>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(([slug, label]) => (
              <li key={slug}><Link href={`/${lang}/${slug}`} className="flex min-h-14 items-center justify-between border border-champagne/60 px-5 font-display text-lg transition-colors hover:border-bordeaux hover:text-bordeaux">{label}<span aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink px-6 py-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(122,31,61,0.4),transparent_60%)]" />
        <Reveal className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl text-champagne md:text-5xl">{a.companyTitle}</h2>
          <p className="mt-6 leading-relaxed text-white/75">{c.legalName} · RC {c.rc} · ICE {c.ice}<br />{c.address}, {c.city}</p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-bordeaux px-6 py-24 text-center text-white">
        <Reveal className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">{a.ctaTitle}</h2>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={dict.contact.general} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{a.cta}</CtaButton>
            <Link href={`/${lang}#booking`} className={outline}>{a.form}</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
