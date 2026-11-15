"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CtaButton from "./CtaButton";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ dict }) {
  const root = useRef(null);
  const h = dict.hero;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-word]", { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.08, delay: 0.2 });
      gsap.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7 });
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
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink px-6 pb-48 pt-28 text-center text-white"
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

      <div className="relative mx-auto max-w-4xl">
        <p
          data-hero-fade
          className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-champagne"
        >
          <span className="h-px w-10 bg-champagne/60" />
          {h.eyebrow}
          <span className="h-px w-10 bg-champagne/60" />
        </p>

        <h1 className="mt-8 font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
          {h.title.split(" ").map((word, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span data-hero-word className="inline-block">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <p data-hero-fade className="mx-auto mt-8 max-w-xl text-base text-white/80 md:text-lg">
          {h.subtitle}
        </p>

        <div data-hero-fade className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
