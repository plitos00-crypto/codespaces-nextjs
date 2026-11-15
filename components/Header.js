import HeaderBar from "./HeaderBar";
import { locales } from "../lib/i18n";

export default function Header({ lang, dict }) {
  return <HeaderBar lang={lang} locales={locales} nav={dict.nav} message={dict.contact.general} />;
}
