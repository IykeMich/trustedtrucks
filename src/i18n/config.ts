// Client-safe locale config. The URL's first segment is the locale (/de/platform); English is the default.
export const locales = ["en", "de", "fr", "es", "it", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (s: string | undefined): s is Locale => locales.includes(s as Locale);

// Endonyms for the language menu; `htmlLang` and `og` keep the site's British English for `en`.
export const localeInfo: Record<Locale, { name: string; htmlLang: string; og: string }> = {
  en: { name: "English", htmlLang: "en-GB", og: "en_GB" },
  de: { name: "Deutsch", htmlLang: "de", og: "de_DE" },
  fr: { name: "Français", htmlLang: "fr", og: "fr_FR" },
  es: { name: "Español", htmlLang: "es", og: "es_ES" },
  it: { name: "Italiano", htmlLang: "it", og: "it_IT" },
  pl: { name: "Polski", htmlLang: "pl", og: "pl_PL" },
};

/** "/network" → "/de/network"; "/" → "/de". */
export const localize = (lang: Locale, path: string) => `/${lang}${path === "/" ? "" : path}`;
