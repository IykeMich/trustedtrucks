import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { localPhotos } from "@/content/media";
import { defaultLocale, hasLocale, localeInfo, locales, localize, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

// Loaded on the server only: client components get just the slice they render, as props.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  de: () => import("./dictionaries/de").then((m) => m.de),
  fr: () => import("./dictionaries/fr").then((m) => m.fr),
  es: () => import("./dictionaries/es").then((m) => m.es),
  it: () => import("./dictionaries/it").then((m) => m.it),
  pl: () => import("./dictionaries/pl").then((m) => m.pl),
};

/** Locale, text and helpers for the current request, read from the [lang] root segment. */
export async function getI18n() {
  const lang = await rootLang();
  if (!hasLocale(lang)) notFound();
  const t = await dictionaries[lang]();
  return {
    lang,
    t,
    photos: localPhotos(t.photos),
    href: (path: string) => localize(lang, path),
    /** Canonical URL plus hreflang alternates for an unprefixed path such as "/about". */
    alternates: (path: string): Metadata["alternates"] => ({
      canonical: localize(lang, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, localize(l, path)])),
        "x-default": localize(defaultLocale, path),
      },
    }),
  };
}
