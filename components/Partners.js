import Image from "next/image";
import Reveal from "./Reveal";
import { HOTELS } from "../lib/partners";
import partners from "../lib/partners-images.json";

const have = (partners && partners.ids) || [];

export default function Partners({ dict }) {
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
                    <span
                      className={`flex h-full w-full items-center justify-center px-6 text-center font-display text-base leading-snug md:text-lg ${
                        h.dark ? "text-champagne" : "text-ink"
                      }`}
                    >
                      {h.name}
                    </span>
                  )}
                </div>
                <span className="mt-4 text-[11px] uppercase tracking-[0.2em] text-ink/55">{h.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
