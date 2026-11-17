import Reveal from "./Reveal";
import Icon from "./Icons";

const pad = (n) => String(n).padStart(2, "0");

const ICONS = [
  "M20 12a8 8 0 0 1-11.7 7.1L4 20l.9-4.1A8 8 0 1 1 20 12z",
  "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  "M4 12.5l5 5L20 6.5",
];

export default function HowItWorks({ dict }) {
  const h = dict.how;
  return (
    <section className="relative overflow-hidden bg-white px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-bordeaux">
            <span aria-hidden="true" className="h-px w-10 bg-bordeaux/60" />
            {h.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-bordeaux/60" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] md:text-6xl">{h.title}</h2>
          <p className="mt-5 text-ink/65">{h.text}</p>
        </Reveal>

        <div className="relative mt-20 grid gap-16 md:grid-cols-3 md:gap-10">
          <div
            aria-hidden="true"
            className="absolute left-[16.67%] right-[16.67%] top-8 hidden border-t border-dashed border-champagne md:block"
          />
          {h.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.12}>
              <div className="relative text-center">
                <span
                  aria-hidden="true"
                  className="absolute -top-6 left-1/2 -translate-x-1/2 select-none font-display text-8xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(122,31,61,0.14)] md:-top-10 md:text-9xl"
                >
                  {pad(i + 1)}
                </span>
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-champagne bg-white text-bordeaux shadow-[0_10px_30px_-12px_rgba(122,31,61,0.45)]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-6 w-6">
                    <path d={ICONS[i]} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="relative mt-7 font-display text-2xl">{step.title}</h3>
                <p className="relative mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink/65">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-20 text-center">
          <a
            href="#booking"
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-bordeaux px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-bordeaux-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux sm:w-auto"
          >
            {h.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
