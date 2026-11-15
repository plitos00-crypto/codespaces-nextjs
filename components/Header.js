import Link from "next/link";
import { locales } from "../lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import CtaButton from "./CtaButton";

export default function Header({ lang, dict }) {
  return (
    <header className="sticky top-0 z-50 border-b border-champagne/20 bg-ink/85 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href={`/${lang}`} className="font-display text-xl tracking-wide">
          BE <span className="text-champagne">HERITAGE</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          <a href="#services" className="text-white/80 transition-colors hover:text-champagne">{dict.nav.services}</a>
          <a href="#sahara" className="text-white/80 transition-colors hover:text-champagne">{dict.nav.sahara}</a>
          <a href="#contact" className="text-white/80 transition-colors hover:text-champagne">{dict.nav.contact}</a>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher lang={lang} locales={locales} />
          <CtaButton message={dict.contact.general} className="hidden px-5 py-2 sm:inline-flex">
            {dict.nav.book}
          </CtaButton>
        </div>
      </div>
    </header>
  );
}
