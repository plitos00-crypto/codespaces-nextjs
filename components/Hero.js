"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import CtaButton from "./CtaButton";
import { siteConfig } from "../lib/config";
import media from "../lib/hero-media.json";

const IMAGE_MS = 7000;
const FALLBACK_MS = 16000;
const SUNS = [318, 262, 338];
const pad = (n) => String(n).padStart(2, "0");

// Priorite : videos > images > scene dessinee
const videoSlides = ((media && media.slides) || []).filter((s) => s && s.video);
const imageSlides = (siteConfig.heroImages || []).filter(Boolean).map((image) => ({ image }));
const SLIDES = videoSlides.length ? videoSlides : imageSlides.length ? imageSlides : [{}, {}, {}];
const COUNT = SLIDES.length;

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
  const videos = useRef([]);
  const bars = useRef([]);
  const touchX = useRef(null);
  const inView = useRef(true);
  const activeRef = useRef(0);
  const reducedRef = useRef(false);

  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [small, setSmall] = useState(null); // null tant que l'appareil n'est pas connu
  const [warm, setWarm] = useState(false); // vrai des que la 1re video joue

  const h = dict.hero;
  const groups = (dict.services && dict.services.groups) || [];
  const label = (i) => (groups[i] ? groups[i].title : "");
  const go = (d) => setActive((a) => (a + d + COUNT) % COUNT);

  useEffect(() => {
    activeRef.current = active;
    reducedRef.current = reduced;
  });

  // Appareil : taille d'ecran, economie de donnees, reduction de mouvement
  useEffect(() => {
    const conn = navigator.connection;
    const slow = conn && (conn.saveData || /2g$/.test(conn.effectiveType || ""));
    const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (slow || noMotion) setReduced(true);
    setSmall(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  // Animation d'entree
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-word]", { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.07, delay: 0.3 });
      gsap.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.8 });
    }, root);
    return () => ctx.revert();
  }, []);

  // Pause des videos quand le hero n'est plus visible
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        videos.current.forEach((v, k) => {
          if (!v) return;
          if (e.isIntersecting && k === activeRef.current && !reducedRef.current) {
            const p = v.play();
            if (p && p.catch) p.catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lecture de la video active (relancee quand la source est connue)
  useEffect(() => {
    const vs = videos.current;
    const cur = vs[active];
    if (cur && !reduced && small !== null) {
      cur.muted = true;
      try {
        cur.currentTime = 0;
      } catch (e) {}
      if (inView.current) {
        const p = cur.play();
        if (p && p.catch) p.catch(() => {});
      }
    }
    const t = setTimeout(() => {
      vs.forEach((v, k) => {
        if (v && k !== active) v.pause();
      });
    }, 1800);
    return () => clearTimeout(t);
  }, [active, reduced, small]);

  // Progression et passage a la suite
  useEffect(() => {
    const setBars = (p) =>
      bars.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleX(${i < active ? 1 : i === active ? p : 0})`;
      });
    setBars(reduced ? 1 : 0);
    if (reduced || COUNT < 2) return;

    if (SLIDES[active].video) {
      const t = setTimeout(() => go(1), FALLBACK_MS);
      return () => clearTimeout(t);
    }

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const tick = (now) => {
      const dt = now - last;
      last = now;
      if (inView.current && !document.hidden) elapsed += dt;
      const p = Math.min(elapsed / IMAGE_MS, 1);
      const b = bars.current[active];
      if (b) b.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        go(1);
        return;
      }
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
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-white"
    >
      {/* Fond plein ecran */}
      <div aria-hidden="true" className="absolute inset-0">
        {SLIDES.map((s, k) => {
          const videoSrc = s.video && !reduced && small !== null ? (small && s.videoSm) || s.video : undefined;
          const next = k === (active + 1) % COUNT;
          return (
            <div
              key={k}
              className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
              style={{ opacity: k === active ? 1 : 0 }}
            >
              {s.video ? (
                <>
                  {s.poster ? (
                    <Image
                      src={s.poster}
                      alt=""
                      fill
                      priority={k === 0}
                      quality={70}
                      sizes="100vw"
                      className="object-cover"
                    />
                  ) : null}
                  <video
                    ref={(el) => {
                      videos.current[k] = el;
                    }}
                    src={videoSrc}
                    muted
                    playsInline
                    loop={COUNT === 1}
                    disablePictureInPicture
                    tabIndex={-1}
                    preload={k === active ? "auto" : warm && next ? "auto" : "none"}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ opacity: 0, transition: "opacity 700ms ease" }}
                    onPlaying={(e) => {
                      e.currentTarget.style.opacity = "1";
                      setWarm(true);
                    }}
                    onTimeUpdate={(e) => {
                      if (k !== active) return;
                      const v = e.currentTarget;
                      const b = bars.current[k];
                      if (b && v.duration) b.style.transform = `scaleX(${Math.min(v.currentTime / v.duration, 1)})`;
                    }}
                    onEnded={() => {
                      if (k === active) go(1);
                    }}
                  />
                </>
              ) : s.image ? (
                <div className={`relative h-full w-full ${k === active ? "hero-kb" : ""}`}>
                  <Image src={s.image} alt="" fill priority={k === 0} quality={80} sizes="100vw" className="object-cover" />
                </div>
              ) : (
                <Scene id={k} sun={SUNS[k % SUNS.length]} />
              )}
            </div>
          );
        })}
      </div>

      {/* Teinte de marque + lisibilite */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bordeaux/35" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/10 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/75 to-transparent" />

      {/* Texte */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-56 pt-28 md:pb-36 md:pt-32">
        <div className="max-w-3xl text-left">
          <p data-hero-fade className="flex items-center gap-4 font-display text-base italic text-champagne md:text-lg">
            <span aria-hidden="true" className="h-px w-8 bg-champagne sm:w-10" />
            {h.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[length:clamp(2rem,4.4vw,4.2rem)] leading-[1.05] tracking-[-0.02em]">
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

          <div data-hero-fade className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <CtaButton message={dict.contact.general} className="min-h-12 w-full sm:w-auto">
              {h.cta}
            </CtaButton>
            <a
              href="#services"
              className="inline-flex min-h-12 w-full items-center justify-center border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto"
            >
              {h.cta2}
            </a>
          </div>
        </div>
      </div>

      {/* Chapitres */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-24 md:pb-8">
        <div className="mx-auto max-w-6xl">
          <p data-hero-fade className="mb-1 font-display text-sm italic text-champagne md:hidden">
            {pad(active + 1)} — {label(active)}
          </p>
          <div className="flex items-end gap-8">
            <ol data-hero-fade className="grid flex-1 grid-cols-3 gap-3 md:max-w-3xl md:gap-6">
              {SLIDES.map((_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`${pad(i + 1)} ${label(i)}`}
                    aria-current={i === active ? "true" : undefined}
                    className="group block w-full py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                  >
                    <span className="relative block h-0.5 w-full overflow-hidden bg-white/25">
                      <span
                        ref={(el) => {
                          bars.current[i] = el;
                        }}
                        className="absolute inset-0 origin-left bg-champagne"
                        style={{ transform: "scaleX(0)" }}
                      />
                    </span>
                    <span
                      className={`mt-3 hidden items-baseline gap-3 transition-colors md:flex ${
                        i === active ? "text-white" : "text-white/50 group-hover:text-white/80"
                      }`}
                    >
                      <span className="font-display text-sm tabular-nums text-champagne">{pad(i + 1)}</span>
                      <span className="truncate font-display text-sm italic">{label(i)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <div data-hero-fade className="hidden gap-2 md:flex">
              <button type="button" onClick={() => go(-1)} aria-label="Previous" className={arrowBtn}>
                <Arrow dir={-1} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next" className={arrowBtn}>
                <Arrow dir={1} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <span data-road-start aria-hidden="true" className="absolute bottom-0 left-1/2 block h-px w-px" />
    </section>
  );
}
