"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "../lib/config";

const label = "block text-[11px] uppercase tracking-[0.3em] text-champagne/80";
const field =
  "mt-2 w-full border-0 border-b border-champagne/40 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/35 transition-colors focus:border-champagne focus:outline-none [color-scheme:dark]";
const stepBtn =
  "flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 text-xl leading-none text-champagne transition-colors hover:bg-champagne hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne disabled:opacity-30";

function fmt(iso, locale) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingForm({ b, groups, sahara }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState("");
  const [min, setMin] = useState("");

  useEffect(() => {
    const t = new Date();
    const p = (n) => String(n).padStart(2, "0");
    setMin(`${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}`);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const lines = [
      b.hello,
      "",
      `${b.lName}: ${name.trim()}`,
      `${b.lService}: ${service}`,
      `${b.lDate}: ${fmt(date, b.locale)}`,
      `${b.lGuests}: ${guests}`,
    ];
    if (notes.trim()) lines.push(`${b.lNotes}: ${notes.trim()}`);
    const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url;
  };

  return (
    <div id="booking" className="mx-auto mt-20 max-w-3xl scroll-mt-24">
      <div className="text-center">
        <p className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-champagne">
          <span aria-hidden="true" className="h-px w-8 bg-champagne/60" />
          {b.eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-champagne/60" />
        </p>
        <h3 className="mt-4 font-display text-3xl md:text-4xl">{b.title}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/60">{b.text}</p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-10 grid gap-x-10 gap-y-8 border border-champagne/25 bg-white/[0.03] p-8 sm:p-12 md:grid-cols-2"
      >
        <div>
          <label htmlFor="bk-name" className={label}>{b.name}</label>
          <input
            id="bk-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <label htmlFor="bk-service" className={label}>{b.service}</label>
          <select
            id="bk-service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${field} ${service ? "" : "text-white/45"}`}
          >
            <option value="" disabled className="bg-ink">{b.choose}</option>
            <optgroup label={b.eyebrow} className="bg-ink">
              <option value={sahara} className="bg-ink text-white">{sahara}</option>
            </optgroup>
            {groups.map((g) => (
              <optgroup key={g.title} label={g.title} className="bg-ink">
                {g.items.map((n) => (
                  <option key={n} value={n} className="bg-ink text-white">{n}</option>
                ))}
              </optgroup>
            ))}
            <option value={b.other} className="bg-ink text-white">{b.other}</option>
          </select>
        </div>

        <div>
          <label htmlFor="bk-date" className={label}>{b.date}</label>
          <input
            id="bk-date"
            type="date"
            required
            min={min || undefined}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <span id="bk-guests" className={label}>{b.guests}</span>
          <div className="mt-3 flex items-center gap-5" role="group" aria-labelledby="bk-guests">
            <button type="button" aria-label={b.less} disabled={guests <= 1} onClick={() => setGuests((g) => Math.max(1, g - 1))} className={stepBtn}>
              −
            </button>
            <span aria-live="polite" className="w-10 text-center font-display text-3xl tabular-nums text-champagne">
              {guests}
            </span>
            <button type="button" aria-label={b.more} disabled={guests >= 30} onClick={() => setGuests((g) => Math.min(30, g + 1))} className={stepBtn}>
              +
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="bk-notes" className={label}>{b.notes}</label>
          <textarea
            id="bk-notes"
            rows={3}
            maxLength={500}
            placeholder={b.notesPh}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${field} resize-none`}
          />
        </div>

        <div className="text-center md:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center bg-champagne px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-champagne-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne sm:w-auto"
          >
            {b.submit}
          </button>
          <p className="mt-4 text-xs text-white/45">{b.hint}</p>
        </div>
      </form>
    </div>
  );
}
