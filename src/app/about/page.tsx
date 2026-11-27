import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { principles } from "@/content/reference";
import { company, links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "About TrustedTrucks",
  description:
    "TrustedTrucks is operated by Konfid.io GmbH in Berlin. The operator runs the infrastructure and nothing else: it does not ship freight, run trucks, broker loads or bid on requests.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        path="/about"
        crumb="About"
        eyebrow="Operated from Berlin"
        title="Infrastructure, and nothing else."
        intro={
          <>
            TrustedTrucks is operated by {company.operator}. The operator runs the infrastructure. It does not ship
            freight, run trucks, broker loads or bid on requests, so the platform is not your competitor.
          </>
        }
      />

      <section aria-labelledby="sme-title" className="on-dark bg-ink py-24 text-paper md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="sme-title" className="h2 lg:col-span-6">Built for the many. Not only the largest.</h2>
          <div className="space-y-5 text-paper/75 lg:col-span-5 lg:col-start-8">
            <p>
              Small and medium-sized operators make up most of this industry: owner-operators, small fleets, regional
              forwarders. They create operational, data and environmental value, and today they capture very little of
              it.
            </p>
            <p className="border-l-2 border-amber pl-4 text-paper">
              A design rule of the architecture: every mechanism must trace to at least one commercial outcome for an
              SME. If it cannot answer “how does this help an SME?”, it should not exist.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pr-title" className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <h2 id="pr-title" className="h2 max-w-[16ch]">Rules that give the network its shape.</h2>
          <ol className="mt-14 border-t-2 border-ink">
            {principles.map((p, i) => (
              <li key={p.name} className="grid gap-3 border-b border-ink/15 py-7 md:grid-cols-12 md:gap-8">
                <span className="font-mono text-xs text-mut md:col-span-1 md:leading-8">0{i + 1}</span>
                <h3 className="text-xl font-semibold tracking-tight md:col-span-3">{p.name}</h3>
                <p className="md:col-span-4">{p.line}</p>
                <p className="text-ink/65 md:col-span-4">{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="co-title" className="bg-paper-2 py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="co-title" className="h3 lg:col-span-4">Company details</h2>
          <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            <div>
              <dt className="eyebrow text-mut">Operator</dt>
              <dd className="mt-2">{company.operator}</dd>
            </div>
            <div>
              <dt className="eyebrow text-mut">Address</dt>
              <dd className="mt-2">
                {company.street}, {company.postcode} {company.city}, {company.country}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-mut">Register</dt>
              <dd className="mt-2">{company.register}</dd>
            </div>
            <div>
              <dt className="eyebrow text-mut">Support</dt>
              <dd className="mt-2">
                <a href={`mailto:${links.supportEmail}`} data-track="contact_click" data-track-location="about" className="underline underline-offset-4">
                  {links.supportEmail}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <a href={links.imprint} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Full imprint on trustedtrucks.com <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </dl>
        </div>
      </section>
      <AosInit />
    </>
  );
}
