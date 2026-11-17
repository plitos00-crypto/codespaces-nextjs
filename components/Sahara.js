import Link from "next/link";
import CtaButton from "./CtaButton";
import { getPageContent } from "../lib/pages";
import Reveal from "./Reveal";

const pad = (n) => String(n).padStart(2, "0");

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Corner({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#e6d0a1" strokeWidth="1" aria-hidden="true" className={`absolute h-6 w-6 ${className}`}>
      <path d="M1 23V8a7 7 0 0 1 7-7h15" />
    </svg>
  );
}

function Dunes() {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full sm:h-40 lg:h-52"
    >
      <path d="M0 150 C 180 90, 340 110, 520 140 S 900 170, 1100 120 S 1360 80, 1440 110 L1440 220 L0 220 Z" fill="#e6d0a1" fillOpacity="0.55" />
      <path d="M0 175 C 220 135, 420 150, 640 170 S 1020 190, 1220 150 S 1400 140, 1440 150 L1440 220 L0 220 Z" fill="#7a1f3d" fillOpacity="0.85" />
      <path d="M0 200 C 260 170, 520 190, 760 200 S 1200 205, 1440 185 L1440 220 L0 220 Z" fill="#2e0a19" />
      <path d="M0 214 C 320 200, 700 214, 1000 210 S 1340 204, 1440 208 L1440 220 L0 220 Z" fill="#0a0a0a" />
      <rect y="216" width="1440" height="4" fill="#0a0a0a" />
    </svg>
  );
}

export default function Sahara({ dict, lang }) {
  const s = dict.sahara;
  const items = s.includes || [];
  const last = items.length - 1;

  return (
    <section
      id="sahara"
      data-station="Sahara"
      className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-b from-champagne-light via-champagne-light to-champagne px-6 pb-44 pt-28 sm:pb-52 lg:pb-64"
    >
      {/* Soleil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(244,234,210,0.95)_0%,rgba(230,208,161,0.55)_38%,transparent_68%)] lg:bottom-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(122,31,61,0.10),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <Reveal>
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-bordeaux">
            <span aria-hidden="true" className="h-px w-10 bg-bordeaux" />
            {s.eyebrow}
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] tracking-[-0.02em] md:text-7xl">{s.title}</h2>
          <p className="mt-5 font-display text-xl italic text-bordeaux md:text-2xl">{s.subtitle}</p>

          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {items.map((line, i) => {
              const all = i === last;
              return (
                <li
                  key={line}
                  className={`flex items-start gap-3 text-sm leading-relaxed ${
                    all ? "sm:col-span-2" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      all ? "bg-bordeaux text-champagne" : "border border-bordeaux/40 text-bordeaux"
                    }`}
                  >
                    <Check />
                  </span>
                  <span className={all ? "pt-1 font-display text-lg italic text-bordeaux" : "pt-1 text-ink/80"}>
                    <span className="mr-2 font-display text-xs tracking-widest text-bordeaux/40">{pad(i + 1)}</span>
                    {line}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-md bg-bordeaux p-2 shadow-[0_40px_70px_-30px_rgba(122,31,61,0.75)]">
            <div className="relative overflow-hidden border border-champagne/50 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,208,161,0.20),transparent_62%)] px-8 py-14 text-center text-white sm:px-12">
              <Corner className="left-3 top-3" />
              <Corner className="right-3 top-3 rotate-90" />
              <Corner className="bottom-3 right-3 rotate-180" />
              <Corner className="bottom-3 left-3 -rotate-90" />

              <p className="text-[11px] uppercase tracking-[0.45em] text-champagne/80">{s.eyebrow}</p>
              <div aria-hidden="true" className="mx-auto mt-5 h-px w-16 bg-champagne/60" />
              <p className="mt-8 font-display text-6xl leading-none text-champagne sm:text-7xl">{s.price}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.35em] text-white/70">{s.priceNote}</p>
              <div aria-hidden="true" className="mx-auto mt-8 h-px w-16 bg-champagne/60" />
              <CtaButton message={`${dict.contact.message} ${s.title}`} className="mt-9 min-h-12 w-full sm:w-auto">
                {s.cta}
              </CtaButton>
              <Link
                href={`/${lang}/sahara-vip-trip`}
                className="mt-6 block text-[11px] uppercase tracking-[0.3em] text-champagne/80 underline-offset-4 transition-colors hover:text-champagne hover:underline"
              >
                {getPageContent(lang).ui.learn}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <Dunes />
    </section>
  );
}
