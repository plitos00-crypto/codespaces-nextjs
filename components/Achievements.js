import Image from "next/image";
import Reveal from "./Reveal";
import { ACHIEVEMENTS } from "../lib/partners";
import partners from "../lib/partners-images.json";

const have = (partners && partners.ids) || [];
const BG = { caftan: "#0a0a0a", cop22: "#ffffff", fifm: "#c98a12", "du-rire": "#ffffff" };
const SHORT = { caftan: "Caftan", cop22: "COP22", fifm: "FIFM", "du-rire": "Du Rire" };

export default function Achievements({ dict }) {
  const a = dict.achievements;
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(122,31,61,0.45),transparent_65%)]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-champagne">
            <span aria-hidden="true" className="h-px w-10 bg-champagne/60" />
            {a.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-champagne/60" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] md:text-6xl">{a.title}</h2>
          <p className="mt-5 text-white/65">{a.text}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-4">
            {ACHIEVEMENTS.map((x) => {
              const logo = have.includes(x.id);
              return (
                <li key={x.id} className="flex flex-col items-center text-center">
                  <div
                    className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full ring-1 ring-champagne/60 shadow-[0_24px_40px_-20px_rgba(0,0,0,0.8)]"
                    style={logo ? { backgroundColor: BG[x.id] } : undefined}
                  >
                    {logo ? (
                      <Image src={`/images/partners/${x.id}.webp`} alt={x.name} fill loading="lazy" sizes="200px" className="object-cover" />
                    ) : (
                      <span className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_25%,#7a1f3d,#14060d_78%)] px-4 text-champagne">
                        <span aria-hidden="true" className="h-px w-8 bg-champagne/50" />
                        <span className="mt-3 font-display text-3xl leading-none md:text-4xl">{SHORT[x.id]}</span>
                        {x.year ? <span className="mt-3 text-[10px] uppercase tracking-[0.3em] text-champagne/70">{x.year}</span> : null}
                      </span>
                    )}
                  </div>
                  <div aria-hidden="true" className="mt-7 w-full max-w-[240px] border-t-2 border-dotted border-champagne/40" />
                  <p className="mt-5 max-w-[240px] font-display text-xl leading-snug text-champagne/90">{x.name}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
