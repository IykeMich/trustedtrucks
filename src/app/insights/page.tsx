import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { OFFICIAL, links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "Insights: technical documentation and resources",
  description:
    "Published TrustedTrucks resources on carbon accounting, ledger reconciliation, compliance boundaries and role-based access, plus the 67-term glossary.",
  alternates: { canonical: "/insights" },
};

// Titles and summaries from the resource pages linked in the official site's footer (fetched 27 Nov 2026).
const resources = [
  {
    area: "Carbon",
    title: "ZZ Carbon Engine Integration",
    summary: "How TrustedTrucks logistics data moves into the ZZ Carbon Registry for measurement, reporting and verification, and how carbon asset classes are kept separate.",
    href: `${OFFICIAL}/resources/carbon/carbon-engine-intro`,
  },
  {
    area: "Compliance & governance",
    title: "Yellow Paper Executive Specification (TT-YELLOW-001)",
    summary: "The executive thesis, identity model and regulatory boundaries: KYC/KYB-verified B2B participants only, and fiat settlement through licensed payment-provider banking APIs.",
    href: `${OFFICIAL}/resources/compliance/yellow-paper-executive`,
  },
  {
    area: "Blockchain & consensus",
    title: "RAFT Transaction Reconciliation Engine",
    summary: "The correctness subsystem that detects and repairs divergence between local command state, the transactional outbox, the indexer and committed ledger state.",
    href: `${OFFICIAL}/resources/blockchain/raft-reconciliation-engine`,
  },
  {
    area: "Security & access",
    title: "Role Profile: Shipper",
    summary: "Access controls and operational scope for the shipper role: organisation-level and delegated tiers, with access isolated to the company’s own data.",
    href: `${OFFICIAL}/resources/security/role-shipper`,
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        path="/insights"
        crumb="Insights"
        eyebrow="Resources · on trustedtrucks.com"
        title="Go deeper."
        intro="Technical documentation TrustedTrucks has published. These open on the official site, which remains the source of truth."
      />
      <section aria-label="Resources" className="bg-paper pb-24 md:pb-32">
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
                  <span className="sr-only">(opens trustedtrucks.com in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <a href={links.glossary} target="_blank" rel="noopener noreferrer" className="link-arrow">
              The glossary: 67 canonical terms, each traced to its source <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
      <AosInit />
    </>
  );
}
