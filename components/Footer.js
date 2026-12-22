import Image from "next/image";
import Link from "next/link";
import { LIVING } from "../lib/living";
import { LIFE } from "../lib/lifestyle";
import { AV } from "../lib/aviation";
import { RESTO } from "../lib/resto";
import { HOTEL } from "../lib/hotels";
import { HAMMAM } from "../lib/hammam";
import { VTT } from "../lib/vtt";
import { CHEVAL } from "../lib/cheval";
import { PARAPENTE } from "../lib/parapente";
import { LABELS } from "../lib/legal";
import { PAGES, getPageContent } from "../lib/pages";
import logo from "../lib/logo.json";
import { siteConfig } from "../lib/config";
import Icon from "./Icons";
import FooterMobile from "./FooterMobile";

const link = "transition-colors hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";
const social =
  "flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-colors hover:bg-champagne hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";

export default function Footer({ dict, lang }) {
  const c = dict.contact;
  const { ui, pages } = getPageContent(lang);
  const to = (x) => `/${lang}/${x}`;
  const TT = { fr: ["Événements et art de vivre", "Voyages et transport", "Séjour et gastronomie"], en: ["Events & lifestyle", "Travel & transport", "Stay & dining"], es: ["Eventos y estilo de vida", "Viajes y transporte", "Estancia y gastronomía"] }[lang];
  const groups = [
    { title: TT[0], links: [{ href: to("events"), label: dict.nav.events }, { href: to("lifestyle-management"), label: LIFE[lang].nav }, { href: to("moroccan-living"), label: LIVING[lang].nav }, { href: to("hammam"), label: HAMMAM[lang].nav }] },
    { title: TT[1], links: [{ href: to("private-aviation"), label: AV[lang].nav }, ...PAGES.map((pg) => ({ href: to(pg.slug), label: pages[pg.slug].nav }))] },
    { title: TT[2], links: [{ href: to("hotels"), label: HOTEL[lang].nav }, { href: to("restaurants"), label: RESTO[lang].nav }, { href: to("experiences"), label: dict.nav.experiences }, { href: to("circuit-vtt-haut-atlas"), label: VTT[lang].nav }, { href: to("balade-cheval-agafay"), label: CHEVAL[lang].nav }, { href: to("parapente-marrakech"), label: PARAPENTE[lang].nav }] },
  ];
  return (
    <footer className="border-t border-champagne/20 bg-ink px-6 pb-28 pt-12 text-sm text-white/60 md:pb-8 md:pt-16">
      <FooterMobile dict={dict} lang={lang} groups={groups} />
      <div className="mx-auto hidden max-w-6xl gap-12 md:grid md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="text-center md:text-left">
          <Image
            src={logo.src}
            alt="BE HERITAGE"
            width={logo.width}
            height={logo.height}
            sizes="160px"
            className="mx-auto h-20 w-auto md:mx-0"
          />
          <p className="mt-5 max-w-xs text-white/60 md:mx-0">{dict.footer.tagline}</p>
        </div>

        <div className="text-center md:text-left">
          <p className="text-[11px] uppercase tracking-[0.35em] text-champagne/80">{ui.trips}</p>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href={`/${lang}/events`} className={link}>
                {dict.nav.events}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/experiences`} className={link}>
                {dict.nav.experiences}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/moroccan-living`} className={link}>
                {LIVING[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/lifestyle-management`} className={link}>
                {LIFE[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/private-aviation`} className={link}>
                {AV[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/restaurants`} className={link}>
                {RESTO[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/hotels`} className={link}>
                {HOTEL[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/hammam`} className={link}>
                {HAMMAM[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/circuit-vtt-haut-atlas`} className={link}>
                {VTT[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/balade-cheval-agafay`} className={link}>
                {CHEVAL[lang].nav}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/parapente-marrakech`} className={link}>
                {PARAPENTE[lang].nav}
              </Link>
            </li>
            {PAGES.map((pg) => (
              <li key={pg.slug}>
                <Link href={`/${lang}/${pg.slug}`} className={link}>
                  {pages[pg.slug].nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center md:text-left">
          <p className="text-[11px] uppercase tracking-[0.35em] text-champagne/80">{c.title}</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`tel:${siteConfig.phoneHref}`} className={`inline-flex items-center gap-3 ${link}`}>
                <Icon name="phone" className="h-4 w-4 text-champagne" />
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-start justify-center gap-3 md:justify-start">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <span className="text-left">
                {siteConfig.address}
                <br />
                {siteConfig.city}
              </span>
            </li>
          </ul>
        </div>

        <div className="text-center md:text-left">
          <p className="text-[11px] uppercase tracking-[0.35em] text-champagne/80">{c.follow}</p>
          <div className="mt-5 flex justify-center gap-3 md:justify-start">
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
              <Icon name="instagram" />
            </a>
            <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}>
              <Icon name="facebook" />
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={social}
            >
              <Icon name="whatsapp" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 hidden max-w-6xl md:flex flex-col items-center justify-between gap-2 border-t border-champagne/15 pt-6 text-xs text-white/45 md:flex-row">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName} · {siteConfig.owner}
          <span className="block text-[11px] text-white/35 md:inline md:before:content-['·'] md:before:mx-2">RC {siteConfig.rc} · ICE {siteConfig.ice}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 md:justify-end">
          <Link href={`/${lang}/about`} className={link}>{LABELS[lang].about}</Link>
          <Link href={`/${lang}/privacy-policy`} className={link}>{LABELS[lang].privacy}</Link>
          <Link href={`/${lang}/legal-notice`} className={link}>{LABELS[lang].notice}</Link>
          <span>{dict.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
