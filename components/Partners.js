import Image from "next/image";
import Reveal from "./Reveal";
import { HOTELS, EMBASSIES, AGENCIES } from "../lib/partners";
import partners from "../lib/partners-images.json";

const have = (partners && partners.ids) || [];

function Plate({ h }) {
  return (
    <span className={`flex h-full w-full flex-col items-center justify-center px-5 text-center ${h.dark ? "text-champagne" : "text-ink"}`}>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span className="mt-3 font-display text-xl leading-tight md:text-2xl">{h.short}</span>
      <span className="mt-2 text-[9px] uppercase tracking-[0.25em] opacity-60">{h.sub}</span>
      <span aria-hidden="true" className="mt-3 h-px w-8 bg-current opacity-40" />
    </span>
  );
}


const FLAG_FILES = { uae: "ae", qatar: "qa", ksa: "sa", france: "fr", usa: "us", hu: "hu" };

function Flag({ id }) {
  return (
    <span className="relative block h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/flags/${FLAG_FILES[id]}.svg`} alt="" loading="lazy" className="h-full w-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/30" />
    </span>
  );
}

export function Embassies({ dict, lang }) {
  return (
    <Reveal delay={0.1}>
      <h3 className="mt-20 flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.35em] text-bordeaux">
        {dict.partners.embassies}
        <span aria-hidden="true" className="h-px flex-1 bg-champagne" />
      </h3>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-6">
        {EMBASSIES.map((e) => (
          <li key={e.id} className="flex flex-col items-center text-center">
            <div className="aspect-square w-full max-w-[140px] overflow-hidden rounded-full ring-1 ring-champagne shadow-[0_18px_30px_-18px_rgba(122,31,61,0.45)]">
              <Flag id={e.id} />
            </div>
            <span className="mt-4 font-display text-lg">{e.name[lang]}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Partners({ dict, lang }) {
  const p = dict.partners;
  return (
    <section className="relative overflow-hidden bg-champagne-light/35 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-bordeaux">
            <span aria-hidden="true" className="h-px w-10 bg-bordeaux/60" />
            {p.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-bordeaux/60" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] md:text-6xl">{p.title}</h2>
          <p className="mt-5 text-ink/65">{p.text}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mt-16 flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.35em] text-bordeaux">
            {p.hotels}
            <span aria-hidden="true" className="h-px flex-1 bg-champagne" />
          </h3>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-4">
            {HOTELS.map((h) => (
              <li key={h.id} className="flex flex-col items-center text-center">
                <div
                  className="group relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full ring-1 ring-champagne transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_40px_-20px_rgba(122,31,61,0.45)] hover:ring-bordeaux/50"
                  style={{ backgroundColor: h.bg }}
                >
                  {have.includes(h.id) ? (
                    <Image
                      src={`/images/partners/${h.id}.webp`}
                      alt={h.name}
                      fill
                      loading="lazy"
                      sizes="200px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <Plate h={h} />
                  )}
                </div>
                <span className="mt-4 text-[11px] uppercase tracking-[0.2em] text-ink/55">{h.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="mt-20 flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.35em] text-bordeaux">
            {p.agencies}
            <span aria-hidden="true" className="h-px flex-1 bg-champagne" />
          </h3>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-3">
            {AGENCIES.map((h) => (
              <li key={h.id} className="flex flex-col items-center text-center">
                <div
                  className="group relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full ring-1 ring-champagne transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_40px_-20px_rgba(122,31,61,0.45)] hover:ring-bordeaux/50"
                  style={{ backgroundColor: h.bg }}
                >
                  {have.includes(h.id) ? (
                    <Image src={`/images/partners/${h.id}.webp`} alt={h.name} fill loading="lazy" sizes="200px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <Plate h={h} />
                  )}
                </div>
                <span className="mt-4 text-[11px] uppercase tracking-[0.2em] text-ink/55">{h.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Embassies dict={dict} lang={lang} />
      </div>
    </section>
  );
}
