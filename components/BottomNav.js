"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { whatsappLink } from "../lib/config";

const HOME = { fr: "Accueil", en: "Home", es: "Inicio" };
const IDS = ["services", "contact"];

const paths = {
  home: "M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10",
  services: "M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z",
  sahara: "M3 18c3-5 6-5 9 0s6 5 9 0M12 3v3M5.6 7.6l1.6 1.6M18.4 7.6l-1.6 1.6",
  contact: "M4 6h16v12H4zM4 7l8 6 8-6",
  events: "M12 3l2.4 5.2 5.6.7-4.1 3.9 1 5.6L12 15.6 7.1 18.4l1-5.6L4 8.9l5.6-.7z",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-[22px] w-[22px]">
      <path d={paths[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BottomNav({ lang, nav, message }) {
  const [current, setCurrent] = useState("home");
  const pathname = usePathname();
  const isHome = pathname === `/${lang}`;
  const go = (id) => (isHome ? `#${id}` : `/${lang}#${id}`);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      let cur = "home";
      for (const id of IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) cur = id;
      }
      setCurrent(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const href = whatsappLink(message);
  const external = href.startsWith("http");

  const item = (id) =>
    `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
      current === id ? "text-champagne" : "text-white/55"
    }`;

  return (
    <nav
      aria-label="Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-champagne/25 bg-ink md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex h-16 max-w-md items-stretch px-1">
        <button
          type="button"
          onClick={() => (isHome ? window.scrollTo({ top: 0, behavior: "smooth" }) : (window.location.href = `/${lang}`))}
          aria-current={isHome && current === "home" ? "page" : undefined}
          className={item(isHome ? "home" : "x")}
        >
          <Icon name="home" />
          <span>{HOME[lang] || HOME.en}</span>
        </button>

        <Link href={`/${lang}/events`} aria-current={pathname === `/${lang}/events` ? "page" : undefined} className={item(pathname === `/${lang}/events` ? "events" : "x")}>
          <Icon name="events" />
          <span>{nav.events}</span>
        </Link>

        <a href={go("services")} aria-current={current === "services" ? "page" : undefined} className={item("services")}>
          <Icon name="services" />
          <span>{nav.services}</span>
        </a>

        <div className="relative flex flex-1 justify-center">
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={nav.book}
            className="absolute -top-6 flex h-14 w-14 items-center justify-center rounded-full border-4 border-ink bg-champagne text-ink shadow-[0_6px_18px_rgba(0,0,0,0.5)] active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-6 w-6">
              <path d="M20 12a8 8 0 0 1-11.7 7.1L4 20l.9-4.1A8 8 0 1 1 20 12z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <span className="mt-auto pb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-champagne">{nav.book}</span>
        </div>

        

        <a href={go("contact")} aria-current={current === "contact" ? "page" : undefined} className={item("contact")}>
          <Icon name="contact" />
          <span>{nav.contact}</span>
        </a>
      </div>
    </nav>
  );
}
