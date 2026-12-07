import Image from "next/image";
import Link from "next/link";
import logo from "../lib/logo.json";
import { siteConfig as c } from "../lib/config";
import { LABELS } from "../lib/legal";
import Icon from "./Icons";

const T = {
  fr: { wa: "WhatsApp", call: "Appeler", dir: "Itinéraire", follow: "Suivez-nous" },
  en: { wa: "WhatsApp", call: "Call us", dir: "Get directions", follow: "Follow us" },
  es: { wa: "WhatsApp", call: "Llamar", dir: "Cómo llegar", follow: "Síguenos" },
};
const soc = "flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne active:bg-champagne active:text-ink";

export default function FooterMobile({ dict, lang, groups }) {
  const t = T[lang] || T.en;
  const L = LABELS[lang];
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.address}, ${c.city}`)}`;
  return (
    <div className="md:hidden">
      <div className="text-center">
        <Image src={logo.src} alt="BE HERITAGE" width={logo.width} height={logo.height} sizes="160px" className="mx-auto h-16 w-auto" />
        <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/60">{dict.footer.tagline}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 bg-champagne text-xs font-medium uppercase tracking-[0.18em] text-ink">
            <Icon name="whatsapp" className="h-4 w-4" />{t.wa}
          </a>
          <a href={`tel:${c.phoneHref}`} className="flex min-h-12 items-center justify-center gap-2 border border-champagne text-xs font-medium uppercase tracking-[0.18em] text-champagne">
            <Icon name="phone" className="h-4 w-4" />{t.call}
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-champagne/20">
        {groups.map((g) => (
          <details key={g.title} className="group border-b border-champagne/20">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-[0.3em] text-champagne [&::-webkit-details-marker]:hidden">
              {g.title}
              <span aria-hidden="true" className="relative block h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-45">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-champagne" />
                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-champagne" />
              </span>
            </summary>
            <ul className="pb-4">
              {g.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="block py-2.5 text-base text-white/75">{l.label}</Link></li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-start gap-4 border border-champagne/25 p-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/50 text-champagne"><Icon name="pin" /></span>
        <span className="text-sm leading-relaxed text-white/75">
          {c.address}<br />{c.city}
          <span className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-champagne">{t.dir}<Icon name="arrow" className="h-3.5 w-3.5" /></span>
        </span>
      </a>

      <div className="mt-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-champagne/80">{t.follow}</p>
        <div className="mt-4 flex justify-center gap-3">
          <a href={c.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={soc}><Icon name="instagram" /></a>
          <a href={c.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={soc}><Icon name="facebook" /></a>
          <a href={`mailto:${c.email}`} aria-label="Email" className={soc}><Icon name="mail" /></a>
        </div>
      </div>

      <div className="mt-10 border-t border-champagne/15 pt-6 text-center text-[11px] leading-relaxed text-white/45">
        <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/60">
          <Link href={`/${lang}/about`}>{L.about}</Link>
          <Link href={`/${lang}/privacy-policy`}>{L.privacy}</Link>
          <Link href={`/${lang}/legal-notice`}>{L.notice}</Link>
        </p>
        <p className="mt-4">© {new Date().getFullYear()} {c.legalName}</p>
        <p>RC {c.rc} · ICE {c.ice}</p>
        <p className="mt-1">{dict.footer.rights}</p>
      </div>
    </div>
  );
}
