import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { EXCURSIONS } from "../../../lib/experiences-a";
import { CITIES, CITIES_INTRO, CITIES_NOTE, DINING, DINING_NOTE, ACTIVITIES, ACTIVITIES_INTRO, PRACTICAL } from "../../../lib/experiences-b";
import CtaButton from "../../../components/CtaButton";
import Reveal from "../../../components/Reveal";

const UI = {
  fr: { home: "Accueil", eyebrow: "Expériences", title: "Marrakech & Maroc : expériences sur mesure", intro: "Découvrez le Maroc à votre rythme, de la médina de Marrakech au Haut Atlas, de la côte atlantique aux quatre villes impériales. Les itinéraires ci-dessous sont des points de départ pour des expériences privées et sur mesure.", tabs: ["Excursions", "Villes impériales", "Tables", "À Marrakech"], exc: "Excursions depuis Marrakech", cities: "Les villes impériales, à votre façon", dining: "Restaurants par ville impériale", act: "Activités à Marrakech", ask: "Me renseigner", en: "Contenu détaillé disponible en anglais pour le moment.", ctaTitle: "Composons votre programme", ctaText: "Dites-nous vos dates et vos envies : nous revenons vers vous avec une proposition sur mesure.", cta: "Planifier mon voyage", form: "Remplir le formulaire", note: "Bon à savoir", options: "Sur demande" },
  en: { home: "Home", eyebrow: "Experiences", title: "Marrakech & Morocco Experiences", intro: "Discover Morocco at your own pace: from Marrakech’s medina and gardens to the High Atlas, Atlantic coast and four imperial cities. The itineraries below are starting points for private, tailor-made experiences.", tabs: ["Excursions", "Imperial cities", "Dining", "In Marrakech"], exc: "Marrakech excursions", cities: "The Imperial Cities, your way", dining: "Restaurants by imperial city", act: "Marrakech activities & experiences", ask: "Ask about this", en: "", ctaTitle: "Let’s shape your programme", ctaText: "Tell us your dates and wishes, and we reply with a tailor-made proposal.", cta: "Plan my trip", form: "Fill in the form", note: "Good to know", options: "On request" },
  es: { home: "Inicio", eyebrow: "Experiencias", title: "Marrakech y Marruecos: experiencias a medida", intro: "Descubra Marruecos a su ritmo, de la medina de Marrakech al Alto Atlas, de la costa atlántica a las cuatro ciudades imperiales. Los itinerarios siguientes son puntos de partida para experiencias privadas y a medida.", tabs: ["Excursiones", "Ciudades imperiales", "Restaurantes", "En Marrakech"], exc: "Excursiones desde Marrakech", cities: "Las ciudades imperiales, a su manera", dining: "Restaurantes por ciudad imperial", act: "Actividades en Marrakech", ask: "Quiero más información", en: "El contenido detallado está por ahora en inglés.", ctaTitle: "Diseñemos su programa", ctaText: "Indíquenos sus fechas y deseos y le respondemos con una propuesta a medida.", cta: "Planificar mi viaje", form: "Rellenar el formulario", note: "Conviene saber", options: "Bajo petición" },
};

const pad = (n) => String(n).padStart(2, "0");
const LOCALES = { fr: "fr_FR", en: "en_US", es: "es_ES" };
const ANCHORS = ["excursions", "cities", "dining", "activities"];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = "Marrakech & Morocco Experiences | BE HERITAGE";
  const description = "Private excursions from Marrakech: Ourika, Imlil, Ouzoud, Essaouira, Casablanca, Aït Benhaddou, Oualidia, the imperial cities and restaurant ideas.";
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    robots: { index: lang === "en", follow: true },
    alternates: { canonical: `/${lang}/experiences` },
    openGraph: { title, description, type: "website", siteName: "BE HERITAGE", url: `/${lang}/experiences`, locale: LOCALES[lang], images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}

function Plus() {
  return (
    <span aria-hidden="true" className="relative block h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45">
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-bordeaux" />
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-bordeaux" />
    </span>
  );
}

export default async function ExperiencesPage({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const u = UI[lang];
  const msg = (x) => `${dict.contact.message} ${x}`;
  const outline = "inline-flex min-h-12 w-full items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto";

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:pb-24 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={`/${lang}`} className="transition-colors hover:text-champagne">{u.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-champagne">{u.eyebrow}</li>
            </ol>
          </nav>
          <h1 className="mt-8 max-w-4xl font-display text-[length:clamp(2.2rem,5vw,4.6rem)] leading-[1.05] tracking-[-0.02em]">{u.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{u.intro}</p>
          {u.en ? <p className="mt-4 text-xs uppercase tracking-[0.2em] text-champagne/80">{u.en}</p> : null}
          <ul className="mt-10 flex flex-wrap gap-3">
            {u.tabs.map((t, i) => (
              <li key={t}>
                <a href={`#${ANCHORS[i]}`} className="inline-flex min-h-11 items-center border border-champagne/50 px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink">{t}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="excursions" lang="en" className="scroll-mt-20 bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal><h2 className="font-display text-3xl md:text-5xl">{u.exc}</h2></Reveal>
          <div className="mt-12 border-t border-champagne">
            {EXCURSIONS.map((x, i) => (
              <details key={x.id} id={x.id} className="group scroll-mt-24 border-b border-champagne">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-7 marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-3xl text-bordeaux/30">{pad(i + 1)}</span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl leading-snug md:text-3xl">{x.title}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.22em] text-bordeaux">{x.tag}</span>
                  </span>
                  <Plus />
                </summary>
                <div className="pb-10 pl-0 md:pl-14">
                  <p className="leading-relaxed text-ink/75">{x.intro}</p>
                  {x.paras ? x.paras.map((p) => <p key={p} className="mt-4 leading-relaxed text-ink/70">{p}</p>) : null}
                  {x.steps ? (
                    <ol className="mt-5 space-y-4">
                      {x.steps.map((s, k) => (
                        <li key={s} className="flex gap-4 text-sm leading-relaxed text-ink/75">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bordeaux/40 font-display text-xs text-bordeaux">{k + 1}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  <div className="mt-6 border-l-2 border-bordeaux bg-champagne-light/50 p-5">
                    <p className="text-[11px] uppercase tracking-[0.25em] text-bordeaux">{u.options}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{x.arrange}</p>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-ink/55"><span className="font-medium text-ink/70">{u.note}: </span>{x.note}</p>
                  <CtaButton variant="dark" message={msg(x.title)} className="mt-6 min-h-12 w-full sm:w-auto">{u.ask}</CtaButton>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="cities" lang="en" className="scroll-mt-20 bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl">{u.cities}</h2>
            <p className="mt-5 leading-relaxed text-ink/70">{CITIES_INTRO}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CITIES.map((c) => (
              <article key={c.name} className="border border-champagne/60 bg-white p-8">
                <h3 className="font-display text-3xl text-bordeaux">{c.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{c.intro}</p>
                <ul className="mt-6 space-y-4 border-t border-champagne pt-6">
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
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/55">{CITIES_NOTE}</p>
        </div>
      </section>

      <section id="dining" lang="en" className="relative scroll-mt-20 overflow-hidden bg-ink px-6 py-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(122,31,61,0.4),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl text-champagne md:text-5xl">{u.dining}</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/60">{DINING_NOTE}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {DINING.map((c) => (
              <article key={c.name} className="border border-champagne/25 bg-white/[0.03] p-8">
                <h3 className="font-display text-3xl text-champagne">{c.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{c.intro}</p>
                <ul className="mt-6 divide-y divide-champagne/15 border-t border-champagne/25">
                  {c.items.map(([n, t]) => (
                    <li key={n} className="py-4 text-sm leading-relaxed text-white/70">
                      <span className="font-display text-lg text-white">{n}</span>
                      <span className="block">{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-white/45">{c.tip}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="activities" lang="en" className="scroll-mt-20 bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl">{u.act}</h2>
            <p className="mt-5 leading-relaxed text-ink/70">{ACTIVITIES_INTRO}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map((a, i) => (
              <article key={a.id} id={a.id} className="scroll-mt-24 flex flex-col border border-champagne/60 bg-white p-8 transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.35)]">
                <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                <h3 className="mt-4 font-display text-2xl">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{a.text}</p>
                {a.list ? (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/70">
                    {a.list.map((l) => <li key={l} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-bordeaux" /><span>{l}</span></li>)}
                  </ul>
                ) : null}
                <CtaButton variant="dark" message={msg(a.title)} className="mt-6 min-h-12 w-full">{u.ask}</CtaButton>
              </article>
            ))}
          </div>
          <p lang="en" className="mt-10 max-w-3xl text-xs leading-relaxed text-ink/55">{PRACTICAL}</p>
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
