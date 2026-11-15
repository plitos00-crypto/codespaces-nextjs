"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Flag from "./Flag";

const META = {
  fr: { name: "Français", label: "Langue" },
  en: { name: "English", label: "Language" },
  es: { name: "Español", label: "Idioma" },
};

export default function LanguageSwitcher({ lang, locales }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const rest = pathname.split("/").slice(2).join("/");
  const current = META[lang];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${current.label}: ${current.name}`}
        className="flex items-center gap-2 rounded-full border border-champagne/50 bg-transparent py-1.5 pl-2.5 pr-2 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:border-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
      >
        <Flag code={lang} />
        <span>{lang}</span>
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        id="lang-menu"
        className={`absolute right-0 top-full z-50 mt-2 w-48 origin-top-right overflow-hidden rounded-lg border border-champagne/60 bg-white py-1 shadow-xl transition-[opacity,transform,visibility] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={`/${l}${rest ? `/${rest}` : ""}`}
              hrefLang={l}
              lang={l}
              onClick={() => setOpen(false)}
              aria-current={l === lang ? "true" : undefined}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-champagne-light ${
                l === lang ? "bg-champagne-light font-semibold text-bordeaux" : "text-ink"
              }`}
            >
              <Flag code={l} />
              <span className="flex-1">{META[l].name}</span>
              {l === lang ? (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-3.5 w-3.5">
                  <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
