"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import CtaButton from "./CtaButton";
import { HERO_SLIDES } from "../lib/hero-slides";
import heroImages from "../lib/hero-images.json";

const SLIDE_MS = 7000;
const ids = (heroImages && heroImages.ids) || [];
const SLIDES = HERO_SLIDES.filter((s) => ids.includes(s.id));
const COUNT = SLIDES.length;
const pad = (n) => String(n).padStart(2, "0");

function Arrow({ dir }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
      <path d={dir < 0 ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const arrowBtn =
  "flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 text-champagne transition-colors hover:bg-champagne hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";

export default function Hero({ dict, lang = "fr" }) {
  const root = useRef(null);
  const bars = useRef([]);
  const touchX = useRef(null);
  const inView = useRef(true);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState([0, 1]);
  const [reduced, setReduced] = useState(false);
  const h = dict.hero;
  const label = (i) => (SLIDES[i] ? SLIDES[i].label[lang] || SLIDES[i].label.en : "");
  const go = (d) => setActive((a) => (a + d + COUNT) % COUNT);

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (r) setReduced(true);
    if (r) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-word]", { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.07, delay: 0.3 });
      gsap.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.8 });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!COUNT) return;
    setSeen((s) => Array.from(new Set([...s, active, (active + 1) % COUNT])));
  }, [active]);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    bars.current.forEach((b, i) => {
      if (b) b.style.transform = `scaleX(${reduced || i < active ? 1 : 0})`;
    });
    if (reduced || COUNT < 2) return;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const tick = (now) => {
      const dt = now - last;
      last = now;
      if (inView.current && !document.hidden) elapsed += dt;
      const p = Math.min(elapsed / SLIDE_MS, 1);
      const b = bars.current[active];
      if (b) b.style.transform = `scaleX(${p})`;
      if (p >= 1) { go(1); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced]);

  return (
    <section
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="BE HERITAGE"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(122,31,61,0.7),#0a0a0a_70%)]" />
      <div aria-hidden="true" className="absolute inset-0">
        {SLIDES.map((s, k) => (
          <div key={s.id} className="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out" style={{ opacity: k === active ? 1 : 0 }}>
            {seen.includes(k) ? (
              <picture>
                <source media="(max-width: 767px)" srcSet={`/images/hero/${s.id}-m.webp`} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/hero/${s.id}.webp`}
                  alt=""
                  decoding="async"
                  loading={k === 0 ? "eager" : "lazy"}
                  fetchPriority={k === 0 ? "high" : "auto"}
                  className={`absolute inset-0 h-full w-full object-cover ${k === active ? "hero-kb" : ""}`}
                  style={{ objectPosition: s.pos }}
                />
              </picture>
            ) : null}
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bordeaux/30" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/35 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/10 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/80 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-56 pt-28 md:pb-40 md:pt-32">
        <div className="max-w-3xl text-left">
          <p data-hero-fade className="flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
            <span aria-hidden="true" className="h-px w-8 bg-champagne sm:w-10" />
            {h.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-[length:clamp(2rem,4.4vw,4.2rem)] leading-[1.05] tracking-[-0.02em]">
            {h.title.split(" ").map((word, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-hero-word className="inline-block">{word}</span>
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">{h.subtitle}</p>
          <div data-hero-fade className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <CtaButton message={dict.contact.general} className="min-h-12 w-full whitespace-nowrap sm:w-auto">{h.cta}</CtaButton>
            <a
              href="#services"
              className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto"
            >
              {h.cta2}
            </a>
          </div>
        </div>
      </div>

      {COUNT > 0 ? (
        <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-24 md:pb-8">
          <div className="mx-auto max-w-6xl">
            <p key={active} className="hero-rise mb-1 font-display text-sm italic text-champagne md:hidden">
              {pad(active + 1)} — {label(active)}
            </p>
            <div className="flex items-end gap-8">
              <ol data-hero-fade className="grid flex-1 gap-3 md:max-w-4xl md:gap-5" style={{ gridTemplateColumns: `repeat(${COUNT}, minmax(0, 1fr))` }}>
                {SLIDES.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`${pad(i + 1)} ${label(i)}`}
                      aria-current={i === active ? "true" : undefined}
                      className="group block w-full py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                    >
                      <span className="relative block h-0.5 w-full overflow-hidden bg-white/25">
                        <span ref={(el) => { bars.current[i] = el; }} className="absolute inset-0 origin-left bg-champagne" style={{ transform: "scaleX(0)" }} />
                      </span>
                      <span className={`mt-3 hidden items-baseline gap-2 transition-colors md:flex ${i === active ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                        <span className="font-display text-sm tabular-nums text-champagne">{pad(i + 1)}</span>
                        <span className="truncate font-display text-sm italic">{label(i)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <div data-hero-fade className="hidden gap-2 md:flex">
                <button type="button" onClick={() => go(-1)} aria-label="Previous" className={arrowBtn}><Arrow dir={-1} /></button>
                <button type="button" onClick={() => go(1)} aria-label="Next" className={arrowBtn}><Arrow dir={1} /></button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <span data-road-start aria-hidden="true" className="absolute bottom-0 left-1/2 block h-px w-px" />
    </section>
  );
}
