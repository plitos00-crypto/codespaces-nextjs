export const locales = ["fr", "en", "es"];
export const defaultLocale = "fr";

const dictionaries = {
  en: () => import("../dictionaries/en.json").then((m) => m.default),
  fr: () => import("../dictionaries/fr.json").then((m) => m.default),
  es: () => import("../dictionaries/es.json").then((m) => m.default),
};

export const hasLocale = (locale) => locales.includes(locale);
export const getDictionary = async (locale) => dictionaries[locale]();
