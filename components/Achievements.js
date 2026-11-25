import Reveal from "./Reveal";
import { ACHIEVEMENTS } from "../lib/partners";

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
          <ul className="mt-16 grid gap-px border border-champagne/20 bg-champagne/20 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((x) => (
              <li key={x.id} className="flex min-h-[200px] flex-col justify-between bg-ink p-8">
                <span className="font-display text-5xl leading-none text-champagne/30">{x.year || "·"}</span>
                <span className="mt-8 font-display text-2xl leading-snug">{x.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
