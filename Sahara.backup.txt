import CtaButton from "./CtaButton";
import Reveal from "./Reveal";

export default function Sahara({ dict }) {
  const s = dict.sahara;
  return (
    <section id="sahara" data-station="Sahara" className="scroll-mt-20 bg-champagne-light px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-bordeaux">{s.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">{s.title}</h2>
          <p className="mt-3 text-lg text-ink/70">{s.subtitle}</p>
          <ul className="mt-8 space-y-3">
            {s.includes.map((line) => (
              <li key={line} className="flex gap-3 text-sm">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-bordeaux" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="bg-bordeaux p-10 text-center text-white">
            <p className="font-display text-6xl text-champagne">{s.price}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/70">{s.priceNote}</p>
            <CtaButton message={`${dict.contact.message} ${s.title}`} className="mt-8">
              {s.cta}
            </CtaButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
