"use client";

import { useCallback, useEffect, useState } from "react";

const STEP = 9;
const round =
  "flex h-12 w-12 items-center justify-center rounded-full border border-champagne/50 text-champagne transition-colors hover:bg-champagne hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";

function justify(list, size) {
  const rows = [];
  let row = [];
  let wide = 0;
  for (const it of list) {
    row.push(it);
    if (it.w > it.h) wide += 1;
    if (wide === size) {
      rows.push(row);
      row = [];
      wide = 0;
    }
  }
  if (row.length) {
    if (rows.length) rows[rows.length - 1].push(...row);
    else rows.push(row);
  }
  return rows;
}

function justifyFit(list, min, max) {
  const rows = [];
  let row = [];
  let sum = 0;
  for (const it of list) {
    row.push(it);
    sum += it.w / it.h;
    if (sum >= min || row.length >= max) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  if (row.length) rows.push(row);
  return rows;
}

export default function EventsGallery({ items, labels, rows, fit }) {
  const [shown, setShown] = useState(STEP);
  const [open, setOpen] = useState(-1);
  const total = items.length;

  const close = useCallback(() => setOpen(-1), []);
  const move = useCallback((d) => setOpen((o) => (o < 0 ? o : (o + d + total) % total)), [total]);

  useEffect(() => {
    if (open < 0) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, move]);

  if (!total) return null;
  const cur = open >= 0 ? items[open] : null;

  return (
    <>
      {rows ? (
        [
          [2, "flex flex-col gap-3 md:hidden"],
          [3, "hidden flex-col gap-4 md:flex"],
        ].map(([size, cls]) => (
          <div key={size} className={cls}>
            {(fit ? justifyFit(items.slice(0, shown), size === 2 ? 2.6 : 4.2, size === 2 ? 2 : 3) : justify(items.slice(0, shown), size)).map((row) => (
              <div key={row[0].t} className="flex items-start gap-3 md:gap-4">
                {row.map((it) => {
                  const n = items.indexOf(it);
                  return (
                    <button
                      key={it.t}
                      type="button"
                      onClick={() => setOpen(n)}
                      aria-label={`${labels.open} ${n + 1} / ${total}`}
                      style={{ flex: `${it.w / it.h} 1 0%` }}
                      className="group relative block min-w-0 overflow-hidden bg-bordeaux-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.t} alt={`${labels.alt} ${n + 1}`} width={it.tw} height={it.th} loading="lazy" decoding="async" className="block h-auto w-full transition-transform duration-700 group-hover:scale-105" />
                      <span aria-hidden="true" className="absolute inset-0 bg-bordeaux/0 transition-colors duration-500 group-hover:bg-bordeaux/20" />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ))
      ) : (
      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {items.slice(0, shown).map((it, i) => (
          <button
            key={it.t}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`${labels.open} ${i + 1} / ${total}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-bordeaux-dark md:mb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={it.t}
              alt={`${labels.alt} ${i + 1}`}
              width={it.tw}
              height={it.th}
              loading="lazy"
              decoding="async"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-bordeaux/0 transition-colors duration-500 group-hover:bg-bordeaux/20" />
          </button>
        ))}
      </div>
      )}

      {shown < total ? (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShown((s) => Math.min(total, s + STEP))}
            className="inline-flex min-h-12 items-center justify-center border border-bordeaux px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-bordeaux transition-colors hover:bg-bordeaux hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
          >
            {labels.more} ({total - shown})
          </button>
        </div>
      ) : null}

      {cur ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.title}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={cur.f}
            src={cur.f}
            alt={`${labels.alt} ${open + 1}`}
            width={cur.w}
            height={cur.h}
            decoding="async"
            className="max-h-[82vh] w-auto max-w-full object-contain"
          />
          <button type="button" onClick={close} aria-label={labels.close} className={`${round} absolute right-4 top-4 sm:right-8 sm:top-8`}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
              <path d="M4 4l12 12M16 4 4 16" strokeLinecap="round" />
            </svg>
          </button>
          <button type="button" onClick={() => move(-1)} aria-label={labels.prev} className={`${round} absolute bottom-6 left-6 sm:bottom-auto sm:left-8 sm:top-1/2 sm:-translate-y-1/2`}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
              <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" onClick={() => move(1)} aria-label={labels.next} className={`${round} absolute bottom-6 right-6 sm:bottom-auto sm:right-8 sm:top-1/2 sm:-translate-y-1/2`}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
              <path d="m6 3 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-display text-sm tabular-nums text-champagne">
            {open + 1} / {total}
          </p>
        </div>
      ) : null}
    </>
  );
}
