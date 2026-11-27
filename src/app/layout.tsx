import type { Metadata, Viewport } from "next";
import { Manrope, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import "aos/dist/aos.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/content/site";

// Manrope is the live site's typeface (body). Barlow Condensed gives headings a freight-signage voice.
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-barlow", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

// A concept must not compete with the official site in search unless deliberately deployed for that.
const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TrustedTrucks: the digital infrastructure for European freight",
    template: "%s · TrustedTrucks",
  },
  description:
    "TrustedTrucks connects shippers, carriers and forwarders in one permissioned network, from the first quotation to proof of delivery, invoice and payment, with your data staying yours.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "TrustedTrucks",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${barlow.variable} ${plexMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Analytics />
      </body>
    </html>
  );
}
