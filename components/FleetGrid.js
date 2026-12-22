"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { whatsappLink } from "../lib/config";

const CATS = ["all", "city", "suv", "premium"];

function Placeholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-bordeaux-dark via-bordeaux to-bordeaux-dark">
      <svg viewBox="0 0 120 50" fill="none" stroke="#e6d0a1" strokeOpacity="0.45" strokeWidth="1.2" aria-hidden="true" className="w-1/2">
        <path d="M6 34h108M14 34l8-14c2-3 5-5 9-5h42c4 0 7 2 9 5l12 14M30 34a8 8 0 1 0 16 0M78 34a8 8 0 1 0 16 0" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function FleetGrid({ cars, have, ui, lang, message }) {
  const [cat, setCat] = useState("all");
  useEffect(() => {
    try {
      const c = new URLSearchParams(window.location.search).get("cat");
      if (CATS.includes(c)) setCat(c);
    } catch (e) {}
  }, []);
  const list = cars.filter((c) => cat === "all" || c.cat === cat).sort((a, b) => a.price - b.price);
  const money = (p) => (ui.cur === "before" ? `€${p}` : `${p} €`);

  return (
    <>
      <div role="group" aria-label={ui.title} className="flex flex-wrap gap-2">
        {CATS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setCat(k)}
            aria-pressed={cat === k}
            className={`min-h-11 border px-5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux ${
              cat === k ? "border-bordeaux bg-bordeaux text-white" : "border-champagne text-bordeaux hover:border-bordeaux"
            }`}
          >
            {ui[k]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const href = whatsappLink(`${message} ${c.name}`);
          const external = href.startsWith("http");
          return (
            <article
              key={c.id}
              className="group relative flex flex-col overflow-hidden bg-white ring-1 ring-champagne/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-22px_rgba(122,31,61,0.4)] hover:ring-bordeaux/40"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-bordeaux-dark">
                {have.includes(c.id) ? (
                  <Image
                    src={`/images/fleet/${c.id}.webp`}
                    alt={c.name}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Placeholder />
                )}
                {c.auto ? (
                  <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-champagne">
                    {ui.auto}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl leading-snug">{c.name}</h3>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl text-bordeaux">{money(c.price)}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-ink/55">{ui.perDay}</span>
                </p>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-6 flex items-center justify-between gap-3 border-t border-champagne/70 pt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-bordeaux after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
                >
                  <span>{ui.ask}</span>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5">
                    <path d="M3 10h13M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
