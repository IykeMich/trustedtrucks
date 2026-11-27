import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { OFFICIAL, links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.insights.meta, alternates: alternates("/insights") };
}

// Resource pages linked in the official site's footer (fetched 27 Nov 2026); text is `insights.resources`, same order.
const resourceLinks = [
  `${OFFICIAL}/resources/carbon/carbon-engine-intro`,
  `${OFFICIAL}/resources/compliance/yellow-paper-executive`,
  `${OFFICIAL}/resources/blockchain/raft-reconciliation-engine`,
  `${OFFICIAL}/resources/security/role-shipper`,
];

export default async function InsightsPage() {
  const { t: d } = await getI18n();
  const t = d.insights;
  const resources = t.resources.map((r, i) => ({ ...r, href: resourceLinks[i] }));
  return (
    <>
      <PageHeader
        path="/insights"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
      />
      <section aria-label={t.listLabel} className="bg-paper pb-24 md:pb-32">
        <div className="wrap">
          <ul className="border-t-2 border-ink">
            {resources.map((r) => (
              <li key={r.href} className="border-b border-ink/15">
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                  <span className="eyebrow text-violet-ink md:col-span-3 md:pt-2">{r.area}</span>
                  <span className="md:col-span-8">
                    <span className="block text-2xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">{r.title}</span>
                    <span className="mt-2 block text-ink/70">{r.summary}</span>
                  </span>
                  <ArrowUpRight className="hidden md:col-span-1 md:block md:justify-self-end" size={22} aria-hidden="true" />
                  <span className="sr-only">{t.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <a href={links.glossary} target="_blank" rel="noopener noreferrer" className="link-arrow">
              {t.glossary} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
      <AosInit />
    </>
  );
}
