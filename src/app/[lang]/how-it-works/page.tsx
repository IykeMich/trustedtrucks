import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FreightWorkflow } from "@/components/sections/FreightWorkflow";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";
import { fmt } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.howItWorks.meta, alternates: alternates("/how-it-works") };
}

// `track` stays English so analytics reports don't split by language.
const sims = [
  { key: "rfq", track: "RFQ creator", href: links.rfqSimulator },
  { key: "payment", track: "Payment settlement", href: links.paymentSimulator },
  { key: "backhaul", track: "Backhaul matching", href: links.backhaulSimulator },
  { key: "carbon", track: "Carbon audit", href: links.carbonSimulator },
] as const;

export default async function HowItWorksPage() {
  const { t: d } = await getI18n();
  const t = d.howItWorks;
  return (
    <>
      <PageHeader
        path="/how-it-works"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
      />
      <FreightWorkflow t={d.workflow} photoText={d.photos} photoLabel={d.common.photo} />
      <section aria-labelledby="phases-title" className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="phases-title" className="h2 lg:col-span-6">{t.phasesTitle}</h2>
            <p className="self-end text-ink/70 lg:col-span-5 lg:col-start-8">{t.phasesBody}</p>
          </div>
          <ol className="mt-14 border-t-2 border-ink">
            {d.lifecycle.map((p) => (
              <li key={p.phase} className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-12 md:gap-8">
                <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:gap-1">
                  <span className="font-mono text-3xl font-medium text-violet-ink">{p.phase}</span>
                  <span className="eyebrow text-mut">{fmt(t.stages, { n: p.stages })}</span>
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
              <h2 className="h3">{t.rehearseTitle}</h2>
              <p className="mt-3 text-ink/70">{t.rehearseBody}</p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {sims.map((s) => (
                <li key={s.key} className="border-b border-ink/15">
                  <a href={s.href} target="_blank" rel="noopener noreferrer" data-track="simulator_click" data-track-label={s.track} className="flex items-center justify-between py-4 font-semibold hover:text-violet-ink">
                    {t.sims[s.key]} <ArrowUpRight size={16} aria-hidden="true" />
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
