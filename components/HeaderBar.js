"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "../lib/logo.json";
import LanguageSwitcher from "./LanguageSwitcher";
import CtaButton from "./CtaButton";

const SECTIONS = ["services", "sahara", "contact"];
const L = {
  fr: { menu: "Menu", discover: "Découvrir", close: "Fermer le menu", sections: "Sur la page d’accueil" },
  en: { menu: "Menu", discover: "Discover", close: "Close menu", sections: "On the home page" },
  es: { menu: "Menú", discover: "Descubrir", close: "Cerrar menú", sections: "En la página de inicio" },
};

export default function HeaderBar({ lang, locales, nav, message, groups }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [current, setCurrent] = useState("");
  const bar = useRef(null);
  const megaRef = useRef(null);
  const pathname = usePathname();
  const t = L[lang] || L.en;
  const isHome = pathname === `/${lang}`;
  const anchor = (id) => (isHome ? `#${id}` : `/${lang}#${id}`);

  const top = [
    { id: "events", href: `/${lang}/events`, label: nav.events },
    { id: "experiences", href: `/${lang}/experiences`, label: nav.experiences },
    { id: "services", href: anchor("services"), label: nav.services },
    { id: "contact", href: anchor("contact"), label: nav.contact },
  ];

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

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

  useEffect(() => {
    const els = ["morocco", ...SECTIONS].map((id) => document.getElementById(id)).filter(Boolean);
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
  }, [pathname]);

  useEffect(() => {
    if (!mega) return;
    const onDown = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) setMega(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMega(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mega]);

  useEffect(() => {
    const html = document.documentElement;
    if (open) html.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const glass = (scrolled || mega) && !open;
  const isActive = (item) => (item.href.startsWith("/") && !item.href.includes("#") ? pathname === item.href : current === item.id);
  const linkCls = (on) =>
    `group relative py-2 text-[11px] font-medium uppercase tracking-[0.25em] transition-colors duration-300 ${on ? "text-champagne" : "text-white/80 hover:text-champagne"}`;
  const underline = (on) =>
    `absolute inset-x-0 -bottom-0.5 h-px origin-left bg-champagne transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-out ${
          hidden && !open && !mega ? "-translate-y-full" : "translate-y-0"
        } ${glass ? "border-champagne/15 bg-ink/90 py-3 backdrop-blur-md" : "border-transparent bg-transparent py-5"}`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link href={`/${lang}`} aria-label="BE HERITAGE" className="block shrink-0 justify-self-start">
            <span className={`relative block transition-[height] duration-500 ${glass ? "h-10 sm:h-12" : "h-12 sm:h-16"}`} style={{ aspectRatio: `${logo.width} / ${logo.height}` }}>
              <Image src={logo.src} alt="BE HERITAGE" fill priority sizes="160px" className="object-contain object-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]" />
            </span>
          </Link>

          <nav ref={megaRef} className="hidden items-center gap-8 lg:flex xl:gap-10">
            {top.map((it) => (
              <a key={it.id} href={it.href} className={linkCls(isActive(it))}>
                {it.label}
                <span aria-hidden="true" className={underline(isActive(it))} />
              </a>
            ))}
            <button
              type="button"
              onClick={() => setMega((m) => !m)}
              aria-expanded={mega}
              aria-controls="mega-menu"
              className={`${linkCls(mega)} flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne`}
            >
              {t.discover}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`h-3 w-3 transition-transform duration-300 ${mega ? "rotate-180" : ""}`}>
                <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </nav>

          <div className="flex items-center justify-end gap-3 sm:gap-4">
            <LanguageSwitcher lang={lang} locales={locales} />
            <CtaButton href={`/${lang}#booking`} className="hidden sm:inline-flex">{nav.book}</CtaButton>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.close : t.menu}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-champagne/50 transition-colors hover:border-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-champagne transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-champagne transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>

        <div
          id="mega-menu"
          className={`absolute inset-x-0 top-full hidden border-b border-champagne/15 bg-ink/95 backdrop-blur-md transition-[opacity,visibility] duration-300 lg:block ${mega ? "visible opacity-100" : "invisible opacity-0"}`}
        >
          <div className="mx-auto grid max-w-6xl grid-cols-3 gap-10 px-6 py-10">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="border-b border-champagne/20 pb-3 text-[11px] uppercase tracking-[0.35em] text-champagne/80">{g.title}</p>
                <ul className="mt-5 space-y-1">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => setMega(false)}
                        aria-current={pathname === l.href ? "page" : undefined}
                        className={`block py-2 font-display text-xl transition-colors hover:text-champagne ${pathname === l.href ? "text-champagne" : "text-white"}`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <span
          ref={bar}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-champagne transition-opacity duration-500 ${glass && !mega ? "opacity-100" : "opacity-0"}`}
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      <div
        id="mobile-menu"
        data-lenis-prevent
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl transition-[opacity,visibility] duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(122,31,61,0.55),transparent_60%)]" />
        <div className="relative h-full overflow-y-auto overscroll-contain px-6 pb-32 pt-28">
          {groups.map((g, gi) => (
            <div key={g.title} className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.35em] text-champagne/80">{g.title}</p>
              <ul className="mt-2">
                {g.links.map((l, i) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      style={{ transitionDelay: open ? `${120 + (gi * 4 + i) * 40}ms` : "0ms" }}
                      className={`block border-b border-champagne/15 py-3 font-display text-2xl transition-[opacity,transform] duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"} ${pathname === l.href ? "text-champagne" : "text-white"}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-[11px] uppercase tracking-[0.35em] text-champagne/80">{t.sections}</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {[["services", nav.services], ["sahara", nav.sahara], ["contact", nav.contact]].map(([id, label]) => (
              <li key={id}>
                <a href={anchor(id)} onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center border border-champagne/40 px-5 text-[11px] uppercase tracking-[0.2em] text-champagne">{label}</a>
              </li>
            ))}
          </ul>
          <CtaButton href={`/${lang}#booking`} onClick={() => setOpen(false)} className="mt-10 w-full">{nav.book}</CtaButton>
        </div>
      </div>
    </>
  );
}
