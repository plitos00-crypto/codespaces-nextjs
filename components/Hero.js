import CtaButton from "./CtaButton";

export default function Hero({ dict }) {
  const h = dict.hero;
  return (
    <section className="bg-gradient-to-br from-ink via-bordeaux-dark to-bordeaux px-6 py-28 text-center text-white md:py-40">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.4em] text-champagne">{h.eyebrow}</p>
        <h1 className="mt-6 font-display text-4xl leading-tight md:text-6xl">{h.title}</h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-white/80 md:text-lg">{h.subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CtaButton message={dict.contact.general}>{h.cta}</CtaButton>
          <a
            href="#services"
            className="inline-flex items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink"
          >
            {h.cta2}
          </a>
        </div>
      </div>
    </section>
  );
}
