import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.networkPage.meta, alternates: alternates("/network") };
}

export default async function NetworkPage() {
  const { t: d } = await getI18n();
  const t = d.networkPage;
  const { groups, profiles } = t;
  return (
    <>
      <PageHeader
        path="/network"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
      />
      <section aria-label={t.listLabel} className="bg-paper pb-24 md:pb-32">
        <div className="wrap">
          {groups.map((g) => (
            <div key={g.id} className="grid gap-6 border-t-2 border-ink py-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="h3">{g.name}</h2>
                <p className="mt-2 max-w-xs text-[0.95rem] text-mut">{g.line}</p>
              </div>
              <ul className="lg:col-span-8">
                {profiles
                  .filter((p) => p.group === g.id)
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
            <p className="text-[0.98rem] leading-relaxed text-ink/75 lg:col-span-6">{t.note}</p>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
              <a href={links.join} target="_blank" rel="noopener noreferrer" data-track="join_network_click" data-track-location="network" className="btn btn-ink">
                {d.common.joinNetwork} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <AosInit />
    </>
  );
}
