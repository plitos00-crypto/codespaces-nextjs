"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "../lib/logo.json";
import LanguageSwitcher from "./LanguageSwitcher";
import CtaButton from "./CtaButton";

const SECTIONS = ["services", "sahara", "contact"];
const MENU_LABEL = { fr: "Menu", en: "Menu", es: "Menú" };

export default function HeaderBar({ lang, locales, nav, message }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const bar = useRef(null);
  const pathname = usePathname();
  const hrefFor = (id) => (id === "events" || id === "experiences" ? `/${lang}/${id}` : pathname === `/${lang}` ? `#${id}` : `/${lang}#${id}`);

  const links = [
    ["events", nav.events],
    ["experiences", nav.experiences],
    ["services", nav.services],
    ["sahara", nav.sahara],
    ["contact", nav.contact],
  ];

  // Defilement : fond verre, masquage a la descente, barre de progression
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      const d = y - last;
      if (Math.abs(d) > 6) {
        setHidden(y > 500 && d > 0);
        last = y;
      }
      if (y <= 500) setHidden(false);
      if (y < 200) setCurrent("");
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Lien actif selon la section visible
  useEffect(() => {
    const ids = ["morocco", ...SECTIONS];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(SECTIONS.includes(e.target.id) ? e.target.id : "");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Menu mobile : blocage du defilement, Echap, redimensionnement
  useEffect(() => {
    const html = document.documentElement;
    if (open) html.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const glass = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-out ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${glass ? "border-champagne/15 bg-ink/85 py-3 backdrop-blur-md" : "border-transparent bg-transparent py-5"}`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-6 md:grid-cols-[1fr_auto_1fr]">
          <Link href={`/${lang}`} aria-label="BE HERITAGE" className="block shrink-0 justify-self-start">
            <span
              className={`relative block transition-[height] duration-500 ${glass ? "h-10 sm:h-12" : "h-12 sm:h-16"}`}
              style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
            >
              <Image
                src={logo.src}
                alt="BE HERITAGE"
                fill
                priority
                sizes="160px"
                className="object-contain object-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:gap-9 md:flex">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={hrefFor(id)}
                className={`group relative py-2 text-[11px] font-medium uppercase tracking-[0.25em] transition-colors duration-300 ${
                  current === id ? "text-champagne" : "text-white/80 hover:text-champagne"
                }`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-champagne transition-transform duration-500 ${
                    current === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3 sm:gap-4">
            <LanguageSwitcher lang={lang} locales={locales} />
            <CtaButton message={message} className="hidden sm:inline-flex">
              {nav.book}
            </CtaButton>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={MENU_LABEL[lang] || "Menu"}
              className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-champagne/50 transition-colors hover:border-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne md:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-champagne transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[3px]"
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-champagne transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[3px]"
                }`}
              />
            </button>
          </div>
        </div>

        <span
          ref={bar}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-champagne transition-opacity duration-500 ${
            glass ? "opacity-100" : "opacity-0"
          }`}
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      <div
        id="mobile-menu"
        data-lenis-prevent
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-ink/95 backdrop-blur-md transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(122,31,61,0.55),transparent_60%)]"
        />
        <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-28">
          <nav className="flex flex-col">
            {links.map(([id, label], i) => (
              <a
                key={id}
                href={hrefFor(id)}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${150 + i * 80}ms` : "0ms" }}
                className={`border-b border-champagne/15 py-5 font-display text-4xl transition-[opacity,transform] duration-700 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                } ${current === id ? "text-champagne" : "text-white"}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div>
            <CtaButton message={message} className="w-full">
              {nav.book}
            </CtaButton>
            <p className="mt-6 text-center text-[10px] uppercase tracking-[0.5em] text-white/40">
              BE HERITAGE · Marrakech
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
