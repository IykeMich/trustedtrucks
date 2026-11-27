import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, hasLocale, locales, type Locale } from "@/i18n/config";

// Every page lives under /<locale>/. A URL without one (/, /platform, an old link) is sent to
// the language the visitor picked before (cookie), else their browser's preference, else English.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return;

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const lang = hasLocale(saved) ? saved : fromAcceptLanguage(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url); // 307: the target depends on the visitor
  res.headers.set("Vary", "Cookie, Accept-Language"); // so a CDN never serves one visitor's redirect to another
  return res;
}

/** "de-AT,de;q=0.9,en;q=0.8" → "de". Region subtags are ignored; unsupported languages fall back to English. */
export function fromAcceptLanguage(header: string | null): Locale {
  const prefs = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.split("-")[0].toLowerCase(), q: q === undefined ? 1 : Number(q) || 0 };
    })
    .filter((p) => p.q > 0)
    .sort((a, b) => b.q - a.q);
  return prefs.map((p) => p.lang).find((l): l is Locale => locales.includes(l as Locale)) ?? defaultLocale;
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension (images, video, robots.txt, sitemap.xml).
  matcher: ["/((?!_next/|icon|.*\\.).*)"],
};
