import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hasLocale, getDictionary } from "../../../lib/i18n";
import { siteConfig } from "../../../lib/config";
import { EXCURSIONS } from "../../../lib/experiences-a";
import { CITIES, CITIES_INTRO, CITIES_NOTE, DINING, DINING_NOTE, ACTIVITIES, ACTIVITIES_INTRO, PRACTICAL } from "../../../lib/experiences-b";
import CtaButton from "../../../components/CtaButton";
import Image from "next/image";
import Reveal from "../../../components/Reveal";
import { EXC_FR } from "../../../lib/exp-fr-a";
import { FR_B } from "../../../lib/exp-fr-b";
import { EXC_ES } from "../../../lib/exp-es-a";
import { ES_B } from "../../../lib/exp-es-b";
import expImages from "../../../lib/exp-images.json";

const UI = {
  fr: { home: "Accueil", eyebrow: "Expériences", title: "Le Maroc, à votre rythme, au départ de Marrakech", intro: "Faites de Marrakech le point de départ d’un voyage privé qui vous ressemble. Entre l’effervescence de la médina, les paysages du Haut Atlas, les villes impériales et la côte atlantique, découvrez le Maroc selon vos envies et à votre propre rythme. Nous imaginons avec vous un itinéraire sur mesure, adapté à vos centres d’intérêt, à la durée de votre séjour et à votre façon de voyager. Excursions, découvertes culturelles ou escapades à travers le pays : chaque expérience est pensée pour vous offrir un séjour personnel, fluide et inoubliable.", tabs: ["Excursions", "Villes impériales", "Tables", "À Marrakech"], exc: "Excursions depuis Marrakech", cities: "Les villes impériales, à votre façon", dining: "Restaurants par ville impériale", act: "Activités à Marrakech", ask: "Me renseigner", en: "Contenu détaillé disponible en anglais pour le moment.", ctaTitle: "Composons votre programme", ctaText: "Dites-nous vos dates et vos envies : nous revenons vers vous avec une proposition sur mesure.", cta: "Planifier mon voyage", form: "Remplir le formulaire", note: "Bon à savoir", options: "Sur demande" },
  en: { home: "Home", eyebrow: "Experiences", title: "Morocco, at Your Own Pace, Starting from Marrakech", intro: "Make Marrakech the starting point for a private journey tailored to you. From the vibrant atmosphere of the Medina and the landscapes of the High Atlas Mountains to the imperial cities and the Atlantic coast, discover Morocco according to your own interests and at your own pace. Together, we create a bespoke itinerary tailored to your interests, the length of your stay, and your preferred way of travelling. Whether you seek excursions, cultural discoveries, or journeys across the country, every experience is thoughtfully designed to make your stay personal, seamless, and unforgettable.", tabs: ["Excursions", "Imperial cities", "Dining", "In Marrakech"], exc: "Marrakech excursions", cities: "The Imperial Cities, your way", dining: "Restaurants by imperial city", act: "Marrakech activities & experiences", ask: "Ask about this", en: "", ctaTitle: "Let’s shape your programme", ctaText: "Tell us your dates and wishes, and we reply with a tailor-made proposal.", cta: "Plan my trip", form: "Fill in the form", note: "Good to know", options: "On request" },
  es: { home: "Inicio", eyebrow: "Experiencias", title: "Marruecos, a su propio ritmo, con salida desde Marrakech", intro: "Haga de Marrakech el punto de partida de un viaje privado diseñado a su medida. Desde el ambiente vibrante de la Medina y los paisajes del Alto Atlas hasta las ciudades imperiales y la costa atlántica, descubra Marruecos según sus preferencias y a su propio ritmo. Diseñamos junto a usted un itinerario a medida, adaptado a sus intereses, a la duración de su estancia y a su forma de viajar. Ya sean excursiones, experiencias culturales o escapadas por todo el país, cada experiencia está cuidadosamente pensada para ofrecerle una estancia personal, fluida e inolvidable.", tabs: ["Excursiones", "Ciudades imperiales", "Restaurantes", "En Marrakech"], exc: "Excursiones desde Marrakech", cities: "Las ciudades imperiales, a su manera", dining: "Restaurantes por ciudad imperial", act: "Actividades en Marrakech", ask: "Quiero más información", en: "El contenido detallado está por ahora en inglés.", ctaTitle: "Diseñemos su programa", ctaText: "Indíquenos sus fechas y deseos y le respondemos con una propuesta a medida.", cta: "Planificar mi viaje", form: "Rellenar el formulario", note: "Conviene saber", options: "Bajo petición" },
};

const NEW_ACT = {
  fr: [
    {"id": "city-tour", "img": "visit-city", "title": "Visite de ville", "subtitle": "Découvrez le Maroc autrement avec Be Heritage.", "text": "De l’effervescence de Marrakech au charme de Rabat, de Fès et de Meknès, jusqu’à la lumière de Tanger, laissez-vous guider à travers les villes emblématiques du royaume. Notre agence de conciergerie de luxe imagine des expériences sur mesure, entre patrimoine, rencontres et art de vivre marocain, pour faire de chaque visite un souvenir inoubliable."},
    {"id": "by-night", "img": "marrakech-night-2", "title": "Marrakech by night", "subtitle": "Marrakech by Night avec Be Heritage", "text": "À la tombée du jour, Marrakech révèle une autre magie. Laissez-vous guider à travers ses ruelles animées, ses places emblématiques et ses adresses confidentielles, puis savourez l’atmosphère envoûtante de la ville illuminée. Avec Be Heritage, chaque soirée devient une expérience élégante et sur mesure."},
  ],
  en: [
    {"id": "city-tour", "img": "visit-city", "title": "City tours", "subtitle": "Discover Morocco differently with Be Heritage.", "text": "From the buzz of Marrakech to the charm of Rabat, Fez and Meknes, and on to the light of Tangier, let us guide you through the kingdom’s emblematic cities. Our luxury concierge agency creates bespoke experiences blending heritage, encounters and the Moroccan art of living, to make every visit an unforgettable memory."},
    {"id": "by-night", "img": "marrakech-night-2", "title": "Marrakech by night", "subtitle": "Marrakech by Night with Be Heritage", "text": "As night falls, Marrakech reveals a different kind of magic. Let us guide you through its lively alleys, emblematic squares and hidden addresses, then enjoy the spellbinding atmosphere of the illuminated city. With Be Heritage, every evening becomes an elegant, tailor-made experience."},
  ],
  es: [
    {"id": "city-tour", "img": "visit-city", "title": "Visita de ciudades", "subtitle": "Descubra Marruecos de otra manera con Be Heritage.", "text": "Desde la efervescencia de Marrakech hasta el encanto de Rabat, Fez y Mequinez, y hasta la luz de Tánger, déjese guiar por las ciudades emblemáticas del reino. Nuestra agencia de conserjería de lujo diseña experiencias a medida, entre patrimonio, encuentros y el arte de vivir marroquí, para convertir cada visita en un recuerdo inolvidable."},
    {"id": "by-night", "img": "marrakech-night-2", "title": "Marrakech de noche", "subtitle": "Marrakech by Night con Be Heritage", "text": "Al caer el día, Marrakech revela otra magia. Déjese guiar por sus animadas callejuelas, sus plazas emblemáticas y sus direcciones más secretas, y disfrute del ambiente cautivador de la ciudad iluminada. Con Be Heritage, cada velada se convierte en una experiencia elegante y a medida."},
  ],
};

const pad = (n) => String(n).padStart(2, "0");
const QUOTE = { fr: "Sur devis", en: "Quote on request", es: "A presupuestar" };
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
    robots: { index: true, follow: true },
    alternates: { canonical: `/${lang}/experiences`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/experiences`])), "x-default": "/fr/experiences" } },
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
  const T = lang === "fr" ? FR_B : lang === "es" ? ES_B : null;
  const EXC = EXCURSIONS.map((x) => ({ ...x, ...((lang === "fr" ? EXC_FR : lang === "es" ? EXC_ES : {})[x.id] || {}) }));
  const CIT = CITIES.map((c) => ({ ...c, ...(T ? T.cities[c.name] : {}) }));
  const DIN = DINING.map((c) => ({ ...c, ...(T ? T.dining[c.name] : {}) }));
  const ACT = [...ACTIVITIES.filter((a) => a.id !== "hammam").map((a) => ({ ...a, ...(T ? T.act[a.id] : {}) })), ...NEW_ACT[lang]];
  const citiesIntro = T ? T.citiesIntro : CITIES_INTRO;
  const citiesNote = T ? T.citiesNote : CITIES_NOTE;
  const diningNote = T ? T.diningNote : DINING_NOTE;
  const actIntro = T ? T.actIntro : ACTIVITIES_INTRO;
  const practical = T ? T.practical : PRACTICAL;
  const have = expImages.ids;
  const photo = (id, cls = "") =>
    have.includes(id) ? (
      <Image src={`/images/exp/${id}.webp`} alt="" fill loading="lazy" sizes="(min-width: 1024px) 400px, 100vw" className={`object-cover ${cls}`} />
    ) : (
      <div className="absolute inset-0 bg-gradient-to-br from-bordeaux-dark via-bordeaux to-bordeaux-dark">
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full opacity-30"><path d="M28 100V56a22 22 0 0 1 44 0v44" fill="none" stroke="#e6d0a1" strokeWidth="0.5" /><path d="M37 100V58a13 13 0 0 1 26 0v42" fill="none" stroke="#e6d0a1" strokeWidth="0.5" /></svg>
      </div>
    );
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
          <ul className="mt-10 flex flex-wrap gap-3">
            {u.tabs.map((t, i) => (
              <li key={t}>
                <a href={`#${ANCHORS[i]}`} className="inline-flex min-h-11 items-center border border-champagne/50 px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink">{t}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="excursions" className="scroll-mt-20 bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal><h2 className="font-display text-3xl md:text-5xl">{u.exc}</h2></Reveal>
          <div className="mt-12 border-t border-champagne">
            {EXC.map((x, i) => (
              <details key={x.id} id={x.id} className="group scroll-mt-24 border-b border-champagne">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-7 marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-3xl text-bordeaux/30">{pad(i + 1)}</span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl leading-snug md:text-3xl">{x.title}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.22em] text-bordeaux">{x.tag}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.22em] text-ink/50">{QUOTE[lang]}</span>
                  </span>
                  <Plus />
                </summary>
                <div className="pb-10 pl-0 md:pl-14">
                  <div className="relative mb-6 aspect-[16/9] overflow-hidden bg-bordeaux-dark">{photo(x.id)}</div>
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

      <section id="cities" className="scroll-mt-20 bg-champagne-light/35 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl">{u.cities}</h2>
            <p className="mt-5 leading-relaxed text-ink/70">{citiesIntro}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CIT.map((c) => (
              <article key={c.name} className="flex h-full flex-col border border-champagne/60 bg-white p-8">
                <div className="relative -mx-8 -mt-8 mb-6 aspect-[16/9] overflow-hidden bg-bordeaux-dark">{photo(c.name.toLowerCase())}</div>
                <h3 className="font-display text-3xl text-bordeaux">{c.name}</h3>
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
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/55">{citiesNote}</p>
        </div>
      </section>

      <section id="dining" className="relative scroll-mt-20 overflow-hidden bg-ink px-6 py-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(122,31,61,0.4),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl text-champagne md:text-5xl">{u.dining}</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/60">{diningNote}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {DIN.map((c) => (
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

      <section id="activities" className="scroll-mt-20 bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl">{u.act}</h2>
            <p className="mt-5 leading-relaxed text-ink/70">{actIntro}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ACT.map((a, i) => (
              <article key={a.id} id={a.id} className={`scroll-mt-24 flex h-full flex-col border border-champagne/60 bg-white p-8 transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.35)] ${i === ACT.length - 1 && ACT.length % 3 === 1 ? "md:col-span-2 md:w-[calc(50%-0.75rem)] md:justify-self-center lg:col-span-1 lg:col-start-2 lg:w-full" : ""}`}>
                <div className="relative -mx-8 -mt-8 mb-6 aspect-[16/10] overflow-hidden bg-bordeaux-dark">{photo(a.img || (a.id === "medina" ? "medina-2" : a.id))}</div>
                <span className="font-display text-4xl text-bordeaux/25">{pad(i + 1)}</span>
                <h3 className="mt-4 font-display text-2xl">{a.title}</h3>
                {a.subtitle ? <p className="mt-2 text-sm font-medium text-bordeaux">{a.subtitle}</p> : null}
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{a.text}</p>
                <div className="flex-1" />
                {a.list ? (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/70">
                    {a.list.map((l) => <li key={l} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-bordeaux" /><span>{l}</span></li>)}
                  </ul>
                ) : null}
                <div className="flex-1" />
                <CtaButton variant="dark" message={msg(a.title)} className="mt-6 min-h-12 w-full">{u.ask}</CtaButton>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink/55">{practical}</p>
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
