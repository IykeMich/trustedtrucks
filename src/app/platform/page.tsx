import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlatformTiers } from "@/components/sections/PlatformTiers";
import { FaqList } from "@/components/sections/FaqList";
import { faqCommand } from "@/content/reference";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "Platform: command centres, permissions and participant tiers",
  description:
    "How TrustedTrucks separates company authority, delegated work and connected services: PT-0 to PT-3, command centres, data ownership and a permissioned foundation.",
  alternates: { canonical: "/platform" },
};

// Source: https://www.trustedtrucks.com/command-center (fetched 27 Nov 2026).
const controls = [
  { n: "01", title: "Identity before action.", body: "The person, organisation or service behind an action is identified. Its acting capacity remains part of the context." },
  { n: "02", title: "Scope before access.", body: "The workspace follows the active role, organisation and assignment. Participation in the network does not grant universal access." },
  { n: "03", title: "Approval before consequence.", body: "Consequential decisions follow their applicable approval policy. Creating an action and approving it can be separate responsibilities." },
  { n: "04", title: "Context after every action.", body: "Agreements, acting capacity and supporting evidence stay connected, so authorised reviewers can understand what happened and why." },
];

const modules = [
  { name: "Freight operations", detail: "Requests, quotations and transport orders" },
  { name: "Treasury & finance", detail: "Company wallets, invoices and approval queues" },
  { name: "People & access", detail: "Team engagements and delegated responsibilities" },
  { name: "Evidence & review", detail: "Delivery records, exceptions and audit history" },
];

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        path="/platform"
        crumb="Platform"
        eyebrow="Command centres · PT-0 / PT-1 / PT-2 / PT-3"
        title="One network. A command centre for every responsibility."
        intro="For the companies making decisions, the people doing the work and the services connecting it all, with clear boundaries around who can do what."
      />

      <section aria-labelledby="cc-title" className="on-dark bg-plum py-24 text-paper md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-lav">PT1 · Company command centre</p>
            <h2 id="cc-title" className="h2 mt-6">The business, in your control.</h2>
            <p className="mt-6 text-paper/75">
              An organisation-wide view of freight, finance, people and evidence. Each company works within its own
              commercial authority and registered capabilities. The modules available depend on the organisation’s
              profile and the signed-in user’s permissions.
            </p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {modules.map((m, i) => (
              <li key={m.name} className="grid grid-cols-[2.5rem_1fr] border-t border-paper/15 py-5">
                <span className="font-mono text-xs leading-7 text-mut-dark">0{i + 1}</span>
                <span>
                  <span className="block text-xl font-semibold tracking-tight">{m.name}</span>
                  <span className="text-paper/65">{m.detail}</span>
                </span>
              </li>
            ))}
            <li className="border-t border-paper/15 pt-5 text-sm text-mut-dark">
              Company authority stays with the organisation. A personal wallet is a separate context.
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="controls-title" className="bg-paper-2 py-24 md:py-32">
        <div className="wrap">
          <h2 id="controls-title" className="h2 max-w-[18ch]">Connected by design. Bounded by authority.</h2>
          <ol className="mt-14 grid border-t-2 border-ink md:grid-cols-2">
            {controls.map((c, i) => (
              <li key={c.n} className={`border-b border-ink/15 py-8 md:pr-10 ${i % 2 ? "md:border-l md:pl-10" : ""}`}>
                <p className="font-mono text-xs text-violet-ink">CONTROL / {c.n}</p>
                <h3 className="h3 mt-3">{c.title}</h3>
                <p className="mt-2 text-ink/70">{c.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-ink/75">
            PT0, the internal platform tier, oversees infrastructure, security, custody and platform governance. It
            supports the network and stays separate from participant work.
          </p>
        </div>
      </section>

      <PlatformTiers withHeading={false} />

      <section aria-labelledby="pq-title" className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="pq-title" className="h3">Questions about command centres</h2>
            <a href={links.commandCentre} target="_blank" rel="noopener noreferrer" className="link-arrow mt-5">
              Official Command Centre page <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqCommand} />
          </div>
        </div>
      </section>
      <AosInit />
    </>
  );
}
