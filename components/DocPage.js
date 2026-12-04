import Link from "next/link";
import { siteConfig as c } from "../lib/config";
import { LEGAL, LABELS } from "../lib/legal";

const fill = (t) =>
  t
    .replaceAll("{legal}", c.legalName).replaceAll("{address}", c.address).replaceAll("{city}", c.city)
    .replaceAll("{email}", c.email).replaceAll("{phone}", c.phone).replaceAll("{rc}", c.rc)
    .replaceAll("{ice}", c.ice).replaceAll("{owner}", c.owner);

export default function DocPage({ lang, docKey }) {
  const L = LABELS[lang];
  const rows = LEGAL[docKey][lang];
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-ink px-6 pb-16 pt-36 text-white md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(122,31,61,0.6),transparent_62%)]" />
        <div className="relative mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.25em] text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={`/${lang}`} className="transition-colors hover:text-champagne">{L.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-champagne">{L[docKey]}</li>
            </ol>
          </nav>
          <h1 className="mt-8 font-display text-[length:clamp(2.1rem,4.6vw,3.8rem)] leading-[1.05]">{L[docKey]}</h1>
          <p className="mt-4 text-xs uppercase tracking-[0.25em] text-champagne/80">{L.updated}</p>
        </div>
      </section>
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-3xl">
          {rows.map(([h, p], i) => (
            <div key={h} className="border-b border-champagne/60 py-8 first:pt-0">
              <h2 className="font-display text-2xl"><span className="mr-3 text-bordeaux/30">{String(i + 1).padStart(2, "0")}</span>{h}</h2>
              <p className="mt-3 leading-relaxed text-ink/75">{fill(p)}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
