import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FreightWorkflow } from "@/components/sections/FreightWorkflow";
import { lifecycle } from "@/content/reference";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "How It Works: the freight lifecycle, quotation to payment",
  description:
    "Freight discovery, quotations and agreements, execution and tracking, proof of delivery, invoicing and payment: the TrustedTrucks lifecycle in ten phases and 105 stages.",
  alternates: { canonical: "/how-it-works" },
};

const sims = [
  { label: "RFQ creator", href: links.rfqSimulator },
  { label: "Payment settlement", href: links.paymentSimulator },
  { label: "Backhaul matching", href: links.backhaulSimulator },
  { label: "Carbon audit", href: links.carbonSimulator },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        path="/how-it-works"
        crumb="How It Works"
        eyebrow="Stages 00–104 · ten phases"
        title="Delivery is a moment. The lifecycle is bigger."
        intro="A freight journey starts before the truck is booked and ends long after it arrives. TrustedTrucks keeps every step attached to the same agreement and the same record."
      />
      <FreightWorkflow />
      <section aria-labelledby="phases-title" className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="phases-title" className="h2 lg:col-span-6">The full lifecycle, phase by phase.</h2>
            <p className="self-end text-ink/70 lg:col-span-5 lg:col-start-8">
              This is the architecture as TrustedTrucks defines it. Stages are activated by the agreement, so not every
              shipment passes through every branch.
            </p>
          </div>
          <ol className="mt-14 border-t-2 border-ink">
            {lifecycle.map((p) => (
              <li key={p.phase} className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-12 md:gap-8">
                <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:gap-1">
                  <span className="font-mono text-3xl font-medium text-violet-ink">{p.phase}</span>
                  <span className="eyebrow text-mut">Stages {p.stages}</span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="h3">{p.title}</h3>
                  <p className="mt-2 text-ink/70">{p.body}</p>
                </div>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 md:col-span-4 md:flex-col md:border-l md:border-ink/15 md:pl-8">
                  {p.tags.map((t) => (
                    <li key={t} className="font-mono text-xs uppercase tracking-widest text-ink/70">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-16 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="h3">Rehearse it before you join</h2>
              <p className="mt-3 text-ink/70">
                The official simulators play each part of the lifecycle on synthetic data. They don’t create real orders,
                payments, tokens or certificates.
              </p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {sims.map((s) => (
                <li key={s.label} className="border-b border-ink/15">
                  <a href={s.href} target="_blank" rel="noopener noreferrer" data-track="simulator_click" data-track-label={s.label} className="flex items-center justify-between py-4 font-semibold hover:text-violet-ink">
                    {s.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <AosInit />
    </>
  );
}
