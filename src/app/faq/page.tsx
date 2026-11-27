import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqList } from "@/components/sections/FaqList";
import { faqBasics, faqCommand, faqNetwork } from "@/content/reference";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "Questions and answers",
  description:
    "What TrustedTrucks is, who it is for, freight modes, data ownership, carrier payment, backhaul matching, carbon accounting and participant tiers.",
  alternates: { canonical: "/faq" },
};

// No FAQPage structured data: Google limits FAQ rich results to authoritative government and health sites.
const groups = [
  { title: "The basics", items: faqBasics, start: 1 },
  { title: "The network", items: faqNetwork, start: 1 + faqBasics.length },
  { title: "Command centres", items: faqCommand, start: 1 + faqBasics.length + faqNetwork.length },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        path="/faq"
        crumb="FAQ"
        eyebrow="25 answers"
        title="Questions, answered."
        intro={
          <>
            Answers as published on trustedtrucks.com. Still unsure? Write to{" "}
            <a href={`mailto:${links.supportEmail}`} data-track="contact_click" data-track-location="faq" className="underline underline-offset-4">
              {links.supportEmail}
            </a>
            .
          </>
        }
      />
      <div className="bg-paper pb-24 md:pb-32">
        {groups.map((g) => {
          const s = g.start;
          return (
            <section key={g.title} aria-labelledby={`faq-${s}`} className="wrap grid gap-8 pb-16 lg:grid-cols-12">
              <h2 id={`faq-${s}`} className="h3 lg:col-span-3 lg:pt-5">
                {g.title}
              </h2>
              <div className="lg:col-span-9">
                <FaqList items={g.items} start={s} />
              </div>
            </section>
          );
        })}
      </div>
      <AosInit />
    </>
  );
}
