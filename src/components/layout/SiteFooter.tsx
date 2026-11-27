import Link from "next/link";
import { Mail, MapPin, Smartphone } from "lucide-react";
import { Wordmark } from "@/components/brand/Mark";
import { company, links } from "@/content/site";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const columns = [
  { title: "The network", items: [["Who it serves", "/network"], ["How it works", "/how-it-works"], ["Platform", "/platform"], ["About", "/about"]] },
  { title: "Explore", items: [["Simulators", links.simulators], ["Command Centre", links.commandCentre], ["Glossary", links.glossary], ["Insights", "/insights"]] },
  { title: "Help", items: [["FAQ", "/faq"], ["Support", links.support], ["Sign in", links.signIn], ["Media credits", "/credits"]] },
  { title: "Legal", items: [["Privacy", links.privacy], ["Terms", links.terms], ["Imprint", links.imprint]] },
] as const;

export function SiteFooter() {
  return (
    <footer className="on-dark relative overflow-hidden bg-night text-paper">
      <div className="wrap grid gap-12 pb-12 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark />
          <p className="mt-6 max-w-xs text-paper/65">The digital infrastructure for European freight. Every move, connected.</p>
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
                TrustedTrucks for Android
              </a>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          {columns.map((col, i) => (
            <nav key={col.title} aria-label={col.title} data-aos="fade-up" data-aos-delay={i * 100}>
              <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-lav">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {col.items.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("/") ? (
                      <Link href={href} className="text-paper/75 hover:text-paper">
                        {label}
                      </Link>
                    ) : (
                      <a href={href} {...ext} className="text-paper/75 hover:text-paper">
                        {label}
                        <span className="sr-only"> (opens in a new tab)</span>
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
      <div className="wrap flex flex-col gap-3 border-t border-paper/10 py-6 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
        <p>© 2026 TrustedTrucks. Design concept for review. Partners, testimonials, team and some figures are demo content.</p>
        <a href={links.linkedin} {...ext} className="hover:text-paper">
          LinkedIn<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  );
}
