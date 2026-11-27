import Link from "next/link";
import { Mail, MapPin, Smartphone } from "lucide-react";
import { Wordmark } from "@/components/brand/Mark";
import { company, links } from "@/content/site";
import { getI18n } from "@/i18n/server";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

// Keys into `footer.columns` / `footer.links` in the dictionary.
const columns = [
  { title: "network", items: [["whoItServes", "/network"], ["howItWorks", "/how-it-works"], ["platform", "/platform"], ["about", "/about"]] },
  { title: "explore", items: [["simulators", links.simulators], ["commandCentre", links.commandCentre], ["glossary", links.glossary], ["insights", "/insights"]] },
  { title: "help", items: [["faq", "/faq"], ["support", links.support], ["signIn", links.signIn], ["credits", "/credits"]] },
  { title: "legal", items: [["privacy", links.privacy], ["terms", links.terms], ["imprint", links.imprint]] },
] as const;

export async function SiteFooter() {
  const { t, href } = await getI18n();
  return (
    <footer className="on-dark relative overflow-hidden bg-night text-paper">
      <div className="wrap grid gap-12 pb-12 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark />
          <p className="mt-6 max-w-xs text-paper/65">{t.footer.tagline}</p>
          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
              {company.operator}, {company.street}, {company.postcode} {company.city}
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
              <a href={`mailto:${links.supportEmail}`} data-track="contact_click" data-track-location="footer" className="hover:underline">
                {links.supportEmail}
              </a>
            </li>
            <li className="flex gap-3">
              <Smartphone size={18} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
              <a href={links.android} {...ext} data-track="app_download_click" data-track-location="footer" className="hover:underline">
                {t.common.android}
              </a>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          {columns.map((col, i) => (
            <nav key={col.title} aria-label={t.footer.columns[col.title]} data-aos="fade-up" data-aos-delay={i * 100}>
              <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-lav">{t.footer.columns[col.title]}</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {col.items.map(([key, url]) => (
                  <li key={key}>
                    {url.startsWith("/") ? (
                      <Link href={href(url)} className="text-paper/75 hover:text-paper">
                        {t.footer.links[key]}
                      </Link>
                    ) : (
                      <a href={url} {...ext} className="text-paper/75 hover:text-paper">
                        {t.footer.links[key]}
                        <span className="sr-only"> {t.common.newTab}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Closing composition: the wordmark as an outlined horizon line. */}
      <p aria-hidden="true" className="select-none overflow-hidden whitespace-nowrap px-[var(--gutter)] text-center font-display text-[min(14vw,15rem)] font-bold uppercase leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(205,183,245,0.35)]">
        TrustedTrucks
      </p>
      <div className="wrap flex flex-col gap-3 border-t border-paper/10 py-6 pr-20! text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
        <p>{t.footer.legalNote}</p>
        <a href={links.linkedin} {...ext} className="hover:text-paper">
          LinkedIn<span className="sr-only"> {t.common.newTab}</span>
        </a>
      </div>
    </footer>
  );
}
