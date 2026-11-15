"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CtaButton from "./CtaButton";
import { siteConfig } from "../lib/config";

gsap.registerPlugin(ScrollTrigger);

// group = index du groupe de services utilise comme legende (aviation, voitures, experiences)
const PANELS = [
  { group: 0, aspect: "aspect-[3/5.2] lg:aspect-[3/5.6]", drift: -6, sun: 318 },
  { group: 1, aspect: "aspect-[3/6.2] lg:aspect-[3/7]", drift: -10, sun: 262 },
  { group: 2, aspect: "aspect-[3/4.4] lg:aspect-[3/4.8]", drift: -4, sun: 338 },
];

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
      <g fill="#e6d0a1">
        <circle cx="52" cy="64" r="1.3" opacity="0.7" />
        <circle cx="236" cy="92" r="1.5" opacity="0.7" />
        <circle cx="118" cy="140" r="1" opacity="0.5" />
        <circle cx="206" cy="188" r="1" opacity="0.45" />
      </g>
      <circle cx="150" cy={sun} r="112" fill={`url(#glow-${id})`} opacity="0.4" />
      <circle cx="150" cy={sun} r="44" fill="#f4ead2" />
      <path d="M0 400 C 60 372, 130 392, 190 400 S 270 384, 300 372 L300 560 L0 560 Z" fill="#5a1530" />
      <path d="M0 455 C 70 425, 140 452, 200 462 S 275 442, 300 432 L300 560 L0 560 Z" fill="#2e0a19" />
      <path d="M0 510 C 80 484, 160 510, 230 512 S 285 500, 300 494 L300 560 L0 560 Z" fill="#14060d" />
    </svg>
  );
}

export default function Hero({ dict }) {
  const root = useRef(null);
  const h = dict.hero;
  const groups = (dict.services && dict.services.groups) || [];
  const images = siteConfig.heroImages || [];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-word]", { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.08, delay: 0.2 });
      gsap.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7 });
      gsap.fromTo(
        "[data-hero-panel]",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut", stagger: 0.14, delay: 0.3, clearProps: "clipPath" }
      );
      gsap.from("[data-hero-img]", { scale: 1.25, duration: 2.2, ease: "power3.out", stagger: 0.14, delay: 0.3 });
      gsap.from("[data-hero-cap]", { opacity: 0, y: 12, duration: 0.9, ease: "power3.out", stagger: 0.14, delay: 1.3 });
      gsap.to("[data-hero-img]", {
        yPercent: (i) => (PANELS[i] ? PANELS[i].drift : -6),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-glow]", {
        yPercent: 35,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[calc(100svh_-_4.5rem)] items-center overflow-hidden bg-ink px-6 pb-32 pt-16 text-white lg:pt-20"
    >
      <div
        data-hero-glow
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-1/4 -top-1/4 h-[130%] bg-[radial-gradient(ellipse_at_50%_35%,rgba(122,31,61,0.95)_0%,rgba(90,21,48,0.55)_35%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-champagne/15 to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p data-hero-fade className="font-display text-lg italic text-champagne">
            {h.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[length:clamp(2.3rem,4vw,3.9rem)] leading-[1.05] tracking-[-0.02em]">
            {h.title.split(" ").map((word, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-hero-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            data-hero-fade
            className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-white/80 md:text-lg lg:mx-0"
          >
            {h.subtitle}
          </p>

          <div
            data-hero-fade
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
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

        <div className="mx-auto grid w-full max-w-md grid-cols-3 items-end gap-3 sm:gap-4 lg:max-w-none">
          {PANELS.map((p, i) => {
            const src = images[i];
            const caption = groups[p.group] ? groups[p.group].title : "";
            return (
              <figure key={i} className="flex flex-col">
                <div
                  data-hero-panel
                  className={`relative w-full overflow-hidden rounded-t-full border border-champagne/50 bg-bordeaux-dark ${p.aspect}`}
                >
                  <div data-hero-img className="absolute inset-x-0 -top-[12%] h-[124%]">
                    {src ? (
                      <Image
                        src={src}
                        alt=""
                        fill
                        priority
                        sizes="(min-width: 1024px) 240px, 34vw"
                        className="object-cover"
                      />
                    ) : (
                      <Scene id={i} sun={p.sun} />
                    )}
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                </div>
                {caption ? (
                  <figcaption data-hero-cap className="mt-3 text-center">
                    <a
                      href="#services"
                      className="font-display text-xs italic text-champagne/90 transition-colors hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne sm:text-sm"
                    >
                      {caption}
                    </a>
                  </figcaption>
                ) : null}
              </figure>
            );
          })}
        </div>
      </div>

      <span data-road-start aria-hidden="true" className="absolute bottom-14 left-1/2 block h-px w-px" />
    </section>
  );
}
