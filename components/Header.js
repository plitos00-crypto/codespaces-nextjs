import HeaderBar from "./HeaderBar";
import { locales } from "../lib/i18n";
import { getPageContent } from "../lib/pages";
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

const TITLES = {
  fr: ["Événements et art de vivre", "Voyages et transport", "Séjour et gastronomie"],
  en: ["Events & lifestyle", "Travel & transport", "Stay & dining"],
  es: ["Eventos y estilo de vida", "Viajes y transporte", "Estancia y gastronomía"],
};

export default function Header({ lang, dict }) {
  const p = getPageContent(lang).pages;
  const to = (slug) => `/${lang}/${slug}`;
  const groups = [
    { title: TITLES[lang][0], links: [
      { href: to("events"), label: dict.nav.events },
      { href: to("lifestyle-management"), label: LIFE[lang].nav },
      { href: to("moroccan-living"), label: LIVING[lang].nav },
      { href: to("hammam"), label: HAMMAM[lang].nav },
    ] },
    { title: TITLES[lang][1], links: [
      { href: to("private-aviation"), label: AV[lang].nav },
      { href: to("car-rental-marrakech"), label: p["car-rental-marrakech"].nav },
      { href: to("sahara-vip-trip"), label: p["sahara-vip-trip"].nav },
      { href: to("hot-air-balloon-marrakech"), label: p["hot-air-balloon-marrakech"].nav },
    ] },
    { title: TITLES[lang][2], links: [
      { href: to("hotels"), label: HOTEL[lang].nav },
      { href: to("restaurants"), label: RESTO[lang].nav },
      { href: to("experiences"), label: dict.nav.experiences },
      { href: to("circuit-vtt-haut-atlas"), label: VTT[lang].nav },
      { href: to("balade-cheval-agafay"), label: CHEVAL[lang].nav },
      { href: to("parapente-marrakech"), label: PARAPENTE[lang].nav },
      { href: to("about"), label: LABELS[lang].about },
    ] },
  ];
  return <HeaderBar lang={lang} locales={locales} nav={dict.nav} message={dict.contact.general} groups={groups} />;
}
