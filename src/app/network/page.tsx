import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { profiles, type ProfileGroup } from "@/content/reference";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "The Network: 17 business profiles",
  description:
    "Shippers, carriers, forwarders and the wider European freight ecosystem: trade finance, factoring, leasing, insurers and customs brokers, connected in one permissioned network.",
  alternates: { canonical: "/network" },
};

const groups: { name: ProfileGroup; line: string }[] = [
  { name: "Movement", line: "The companies that plan and physically move the freight." },
  { name: "Trade", line: "The cargo owners, on both sides of the border." },
  { name: "Capital", line: "The finance, leasing and insurance around the journey." },
  { name: "Specialists", line: "Customs, systems and investor participation, each with a defined scope." },
];

export default function NetworkPage() {
  return (
    <>
      <PageHeader
        path="/network"
        crumb="The Network"
        eyebrow="17 business profiles"
        title="The whole industry, in the same frame."
        intro="More than shippers, carriers and forwarders: an ecosystem that connects the organisations, specialists and economic relationships behind the journey."
      />
      <section aria-label="Business profiles by group" className="bg-paper pb-24 md:pb-32">
        <div className="wrap">
          {groups.map((g) => (
            <div key={g.name} className="grid gap-6 border-t-2 border-ink py-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="h3">{g.name}</h2>
                <p className="mt-2 max-w-xs text-[0.95rem] text-mut">{g.line}</p>
              </div>
              <ul className="lg:col-span-8">
                {profiles
                  .filter((p) => p.group === g.name)
                  .map((p) => {
                    const n = profiles.indexOf(p) + 1; // profiles are already listed in group order
                    return (
                      <li key={p.name} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-ink/10 py-4 sm:grid-cols-[2.5rem_16rem_1fr]">
                        <span className="font-mono text-xs leading-7 text-mut">{String(n).padStart(2, "0")}</span>
                        <span className="text-lg font-semibold tracking-tight">{p.name}</span>
                        <span className="col-start-2 text-ink/70 sm:col-start-3 sm:leading-7">{p.line}</span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
          <div className="grid gap-8 border-t-2 border-ink pt-10 lg:grid-cols-12">
            <p className="text-[0.98rem] leading-relaxed text-ink/75 lg:col-span-6">
              Business profiles describe participation. Company authority, personal identity and purpose-bound external
              access follow separate participant capacities (PT-1, PT-2 and PT-3). Investor and token participation do
              not automatically grant commercial authority.
            </p>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
              <a href={links.join} target="_blank" rel="noopener noreferrer" data-track="join_network_click" data-track-location="network" className="btn btn-ink">
                Join the network <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <AosInit />
    </>
  );
}
