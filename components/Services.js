import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { whatsappLink } from "../lib/config";

// Images des cartes : ajoutez "id-du-service": "/images/fichier.jpg"
// ids : jets, charter, suv, city, vip, drivers, agafay, excursions, tours, hotels, restaurants, events, concierge
const IMAGES = {
  concierge: "/images/lifestyle/concierge.webp?v=2",
  excursions: "/images/exp/ourika.webp",
  tours: "/images/exp/medina.webp",
  agafay: "/images/exp/agafay.webp",
  vtt: "/images/exp/vtt-haut-atlas.webp",
  cheval: "/images/exp/cheval-agafay.webp",
  parapente: "/images/exp/parapente.webp",
  hammam: "/images/hammam/01.webp",
  living: "/images/living/living-3.webp",
  balloon: "/images/pages/balloon-card-2.webp",
  hotels: "/images/hotels/02-t.webp",

  restaurants: "/images/resto/01-t.webp",

  jets: "/images/aviation/cabin1.webp",
  charter: "/images/aviation/ground.webp",

  suv: "/images/fleet/dacia-duster.webp",
  city: "/images/fleet/fiat-500.webp",
  vip: "/images/pages/vip-card.webp",
  drivers: "/images/fleet/range-rover-sport.webp",

  events: "/images/events/01-t.webp",
};

const COLS = {
  1: "grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const MORE = { fr: "Voir plus", en: "Read more", es: "Ver más" };
const pad = (n) => String(n).padStart(2, "0");

function Placeholder() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-bordeaux-dark via-bordeaux to-bordeaux-dark">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-30 transition-transform duration-700 group-hover:scale-105"
      >
        <path d="M28 100V56a22 22 0 0 1 44 0v44" fill="none" stroke="#e6d0a1" strokeWidth="0.5" />
        <path d="M37 100V58a13 13 0 0 1 26 0v42" fill="none" stroke="#e6d0a1" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

function WideCard({ item, number, dict, ask, lang }) {
  const src = IMAGES[item.id];
  const href = whatsappLink(`${dict.contact.message} ${item.name}`);
  const internal = item.id === "concierge" ? `/${lang}/lifestyle-management` : null;
  const link = internal || href;
  const external = !internal && href.startsWith("http");
  return (
    <article className="group relative grid w-full overflow-hidden bg-white ring-1 ring-champagne/60 transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.4)] md:grid-cols-[5fr_7fr]">
      <div className="relative aspect-[4/3] overflow-hidden bg-bordeaux-dark md:aspect-auto md:min-h-[420px]">
        {src ? (
          <Image src={src} alt="" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105" />
        ) : null}
        <span className="absolute left-5 top-4 font-display text-sm tracking-[0.2em] text-champagne">{number}</span>
      </div>
      <div className="flex flex-col justify-center px-8 py-10 md:px-16 md:py-14">
        <span aria-hidden="true" className="h-px w-12 bg-bordeaux" />
        <h4 className="mt-6 font-display text-3xl leading-tight md:text-5xl">{item.name}</h4>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">{item.text}</p>
        <a
          href={link}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="mt-9 inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap bg-bordeaux px-9 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-bordeaux-dark sm:w-auto sm:self-start"
        >
          {ask}
        </a>
      </div>
    </article>
  );
}

function Card({ item, number, dict, ask, lang }) {
  const src = IMAGES[item.id];
  const CARS = ["suv", "city", "vip", "drivers"];
  const carsHref = CARS.includes(item.id) ? `/${lang}/car-rental-marrakech#fleet` : null;
  const expHref = { excursions: "excursions", tours: "imperial-cities-tour", agafay: "excursions#agafay", vtt: "circuit-vtt-haut-atlas", cheval: "balade-cheval-agafay", parapente: "parapente-marrakech", living: "moroccan-living", hammam: "hammam", balloon: "hot-air-balloon-marrakech", concierge: "lifestyle-management", restaurants: "restaurants", hotels: "hotels", jets: "private-aviation", charter: "private-aviation" }[item.id];
  const eventsHref = item.id === "events" ? `/${lang}/events` : item.id === "vip" ? `/${lang}/luxury-transport-morocco` : carsHref || (expHref ? `/${lang}/${expHref}` : null);
  const href = eventsHref || whatsappLink(`${dict.contact.message} ${item.name}`);
  const external = !eventsHref && href.startsWith("http");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-white ring-1 ring-champagne/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.4)] hover:ring-bordeaux/40">
      <div className="relative aspect-[4/3] overflow-hidden bg-bordeaux-dark">
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <Placeholder />
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
        <span className="absolute left-5 top-4 font-display text-sm tracking-[0.2em] text-champagne">{number}</span>
        {item.price ? (
          <span className="absolute right-4 top-4 bg-champagne px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ink">
            {item.price}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h4 className="font-display text-xl leading-snug">{item.name}</h4>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65" style={item.id === "vip" ? { display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } : undefined}>{item.text}</p>
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="mt-6 flex items-center justify-between gap-3 border-t border-champagne/70 pt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-bordeaux after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
        >
          <span>{item.id === "vip" ? MORE[lang] : ask}</span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
          >
            <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  );
}

export default function Services({ dict, lang }) {
  const s = dict.services;
  return (
    <section id="services" className="scroll-mt-20 bg-champagne-light/35 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-bordeaux">
                <span aria-hidden="true" className="h-px w-10 bg-bordeaux" />
                {s.eyebrow}
              </p>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-[-0.01em] md:text-6xl">{s.title}</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-ink/65 lg:justify-self-end">{s.intro}</p>
          </div>
        </Reveal>

        {s.groups.map((group, gi) => (
          <div key={group.id} data-station={group.title} className="mt-20 first-of-type:mt-16">
            <Reveal>
              <div className="flex flex-wrap items-end gap-x-5 gap-y-3 border-b border-champagne pb-4">
                <span className="font-display text-4xl leading-none text-bordeaux/25 md:text-5xl">{pad(gi + 1)}</span>
                <h3 className="font-display text-2xl text-bordeaux md:text-3xl">{group.title}</h3>
                {group.id === "cars" ? (
                  <Link
                    href={`/${lang}/car-rental-marrakech#fleet`}
                    className="group/more ml-auto inline-flex items-center gap-3 pb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-bordeaux focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
                  >
                    {s.moreCars}
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover/more:translate-x-1.5">
                      <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                ) : null}
              </div>
            </Reveal>

            <div className={`mt-8 grid gap-6 ${COLS[group.items.length] || COLS[3]}`}>
              {group.items.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 4) * 0.08} className="h-full">
                  {group.items.length === 1 ? <WideCard item={item} number={pad(idx + 1)} dict={dict} ask={s.ask} lang={lang} /> : <Card item={item} number={pad(idx + 1)} dict={dict} ask={["suv", "city", "vip", "drivers"].includes(item.id) ? s.fleetCta : s.ask} lang={lang} />}
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
