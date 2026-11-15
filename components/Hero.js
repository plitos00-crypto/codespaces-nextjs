"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CtaButton from "./CtaButton";
import { siteConfig } from "../lib/config";

gsap.registerPlugin(ScrollTrigger);

const SLIDE_MS = 7000;
const SUNS = [318, 262, 338];
const pad = (n) => String(n).padStart(2, "0");

// Scene dessinee, utilisee tant qu'aucune image n'est renseignee
function Scene({ id, sun }) {
  return (
    <svg
      viewBox="0 0 300 560"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14060d" />
          <stop offset="0.45" stopColor="#4a1128" />
          <stop offset="0.62" stopColor="#7a1f3d" />
          <stop offset="0.72" stopColor="#e6d0a1" />
          <stop offset="1" stopColor="#e6d0a1" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f4ead2" />
          <stop offset="0.55" stopColor="#e6d0a1" />
          <stop offset="1" stopColor="#e6d0a1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="560" fill={`url(#sky-${id})`} />
      <circle cx="150" cy={sun} r="112" fill={`url(#glow-${id})`} opacity="0.4" />
      <circle cx="150" cy={sun} r="44" fill="#f4ead2" />
      <path d="M0 400 C 60 372, 130 392, 190 400 S 270 384, 300 372 L300 560 L0 560 Z" fill="#5a1530" />
      <path d="M0 455 C 70 425, 140 452, 200 462 S 275 442, 300 432 L300 560 L0 560 Z" fill="#2e0a19" />
      <path d="M0 510 C 80 484, 160 510, 230 512 S 285 500, 300 494 L300 560 L0 560 Z" fill="#14060d" />
    </svg>
  );
}

function Arrow({ dir }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
      <path d={dir < 0 ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const arrowBtn =
  "flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 text-champagne transition-colors hover:bg-champagne hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";

export default function Hero({ dict }) {
  const root = useRef(null);
  const touchX = useRef(null);
  const h = dict.hero;
  const groups = (dict.services && dict.services.groups) || [];
  const pics = (siteConfig.heroImages || []).filter(Boolean);
  const slides = pics.length ? pics : [null, null, null];
  const count = slides.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (d) => setActive((a) => (a + d + count) % count);
  const label = (i) => (groups[i] ? groups[i].title : "");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-word]", { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.07, delay: 0.3 });
      gsap.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.8 });
      gsap.from("[data-hero-frame]", { opacity: 0, scale: 1.03, duration: 1.8, ease: "power3.out", delay: 0.4 });
      gsap.from("[data-hero-bg]", { scale: 1.12, duration: 2.6, ease: "power3.out" });
      gsap.to("[data-hero-bg]", {
        yPercent: 9,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="BE HERITAGE"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink px-6 pb-36 pt-32 text-white"
    >
      {/* Fond : une image plein ecran a la fois, etalonnee aux couleurs de la marque */}
      <div data-hero-bg aria-hidden="true" className="absolute inset-x-0 -top-[8%] h-[116%]">
        {slides.map((src, k) => (
          <div
            key={k}
            className="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out"
            style={{ opacity: k === active ? 1 : 0 }}
          >
            <div className={`relative h-full w-full ${k === active ? "hero-kb" : ""}`}>
              {src ? (
                <Image
                  src={src}
                  alt=""
                  fill
                  priority={k === 0}
                  quality={85}
                  sizes="100vw"
                  className="object-cover grayscale contrast-[1.08] brightness-90"
                />
              ) : (
                <Scene id={k} sun={SUNS[k % SUNS.length]} />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Etalonnage : teinte bordeaux, hautes lumieres champagne, ombres noires */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bordeaux opacity-60 mix-blend-color" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bordeaux/25 mix-blend-multiply" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-champagne/30 mix-blend-soft-light" />

      {/* Voiles de lisibilite */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/35 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/20" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/85 to-transparent" />

      {/* Cadre fin champagne */}
      <div
        data-hero-frame
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-champagne/25 sm:inset-6"
      />

      {/* Texte */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="text-left">
          <p data-hero-fade className="flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
            <span aria-hidden="true" className="h-px w-10 bg-champagne" />
            {h.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[length:clamp(2.2rem,4.6vw,4.4rem)] leading-[1.04] tracking-[-0.02em]">
            {h.title.split(" ").map((word, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-hero-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            {h.subtitle}
          </p>

          <div data-hero-fade className="mt-9 flex flex-col items-start gap-4 sm:flex-row">
            <CtaButton message={dict.contact.general} className="min-h-12">
              {h.cta}
            </CtaButton>
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink"
            >
              {h.cta2}
            </a>
          </div>
        </div>

        {/* Numero de la diapositive + service */}
        <div aria-hidden="true" className="hidden select-none flex-col items-end text-right lg:flex">
          <span key={`l-${active}`} className="hero-rise font-display text-lg italic text-champagne">
            {label(active)}
          </span>
          <span
            key={`n-${active}`}
            className="hero-rise font-display text-[clamp(6rem,13vw,11rem)] leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgba(230,208,161,0.45)]"
          >
            {pad(active + 1)}
          </span>
        </div>
      </div>

      {/* Controles */}
      <div data-hero-fade className="absolute inset-x-0 bottom-9 z-20 px-8 sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <div className="flex min-w-0 items-center gap-5">
            <span className="font-display text-sm tabular-nums text-champagne">
              {pad(active + 1)} <span className="text-white/40">/ {pad(count)}</span>
            </span>
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${i + 1} / ${count}`}
                  aria-current={i === active ? "true" : undefined}
                  className="flex h-6 w-10 items-center sm:w-16"
                >
                  <span className="relative block h-0.5 w-full overflow-hidden bg-white/30">
                    <span
                      className="hero-bar absolute inset-0 origin-left bg-champagne"
                      style={
                        i < active
                          ? { transform: "scaleX(1)" }
                          : i === active
                          ? {
                              animation: `hero-progress ${SLIDE_MS}ms linear forwards`,
                              animationPlayState: paused ? "paused" : "running",
                            }
                          : { transform: "scaleX(0)" }
                      }
                      onAnimationEnd={() => {
                        if (i === active) go(1);
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className={arrowBtn}>
              <Arrow dir={-1} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className={arrowBtn}>
              <Arrow dir={1} />
            </button>
          </div>
        </div>
      </div>

      <span data-road-start aria-hidden="true" className="absolute bottom-24 left-1/2 block h-px w-px" />
    </section>
  );
}
