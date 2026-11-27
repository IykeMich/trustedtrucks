import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { localeInfo, locales, localize } from "@/i18n/config";

const routes = ["/", "/network", "/how-it-works", "/platform", "/about", "/insights", "/faq", "/credits"];

// One entry per page per language, each listing its translations (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((r) => {
    const languages = Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, `${SITE_URL}${localize(l, r)}`]));
    return locales.map((l) => ({
      url: `${SITE_URL}${localize(l, r)}`,
      changeFrequency: "monthly" as const,
      priority: r === "/" ? 1 : 0.6,
      alternates: { languages },
    }));
  });
}
