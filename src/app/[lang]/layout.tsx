import type { Metadata, Viewport } from "next";
import { Manrope, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import "aos/dist/aos.css";
import "../globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/content/site";
import { localeInfo, locales } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

// Manrope is the live site's typeface (body). Barlow Condensed gives headings a freight-signage voice.
// latin-ext covers Polish (ą ę ł ś ż …) and the accented names in the demo content.
const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });
const barlow = Barlow_Condensed({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-barlow", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

// A concept must not compete with the official site in search unless deliberately deployed for that.
const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

// Every language is prerendered; unknown prefixes never reach here (src/proxy.ts sends them to /<locale>/…).
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t, alternates } = await getI18n();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: "%s · TrustedTrucks",
    },
    description: t.meta.description,
    alternates: alternates("/"),
    openGraph: {
      type: "website",
      siteName: "TrustedTrucks",
      locale: localeInfo[lang].og,
    },
    twitter: { card: "summary_large_image" },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getI18n();
  return (
    <html lang={localeInfo[lang].htmlLang} className={`${manrope.variable} ${barlow.variable} ${plexMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader lang={lang} t={{ ...t.header, nav: t.nav, signIn: t.common.signIn, language: t.common.language }} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <ScrollToTop label={t.common.toTop} />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Analytics />
      </body>
    </html>
  );
}
