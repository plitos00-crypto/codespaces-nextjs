import { siteConfig } from "../lib/config";
import CtaButton from "./CtaButton";

export default function Contact({ dict }) {
  const c = dict.contact;
  const hasDetails = siteConfig.whatsapp || siteConfig.email;
  return (
    <section id="contact" className="scroll-mt-20 bg-ink px-6 py-24 text-center text-white">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-3xl text-champagne md:text-5xl">{c.title}</h2>
        <p className="mt-4 text-white/70">{c.text}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {siteConfig.whatsapp ? <CtaButton message={c.general}>{c.whatsapp}</CtaButton> : null}
          {siteConfig.email ? (
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink"
            >
              {c.email}
            </a>
          ) : null}
        </div>
        {!hasDetails ? <p className="mt-8 text-sm text-champagne/70">{c.soon}</p> : null}
      </div>
    </section>
  );
}
