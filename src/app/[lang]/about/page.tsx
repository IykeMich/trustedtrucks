import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { company, links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";
import { rich } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.about.meta, alternates: alternates("/about") };
}

export default async function AboutPage() {
  const { t: d } = await getI18n();
  const t = d.about;
  return (
    <>
      <PageHeader
        path="/about"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={rich(t.intro, { operator: company.operator })}
      />

      <section aria-labelledby="sme-title" className="on-dark bg-ink py-24 text-paper md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="sme-title" className="h2 lg:col-span-6">{t.smeTitle}</h2>
          <div className="space-y-5 text-paper/75 lg:col-span-5 lg:col-start-8">
            <p>{t.sme}</p>
            <p className="border-l-2 border-amber pl-4 text-paper">{t.smeRule}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pr-title" className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <h2 id="pr-title" className="h2 max-w-[16ch]">{t.rulesTitle}</h2>
          <ol className="mt-14 border-t-2 border-ink">
            {d.principles.map((p, i) => (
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
          <h2 id="co-title" className="h3 lg:col-span-4">{t.companyTitle}</h2>
          <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            <div>
              <dt className="eyebrow text-mut">{t.operator}</dt>
              <dd className="mt-2">{company.operator}</dd>
            </div>
            <div>
              <dt className="eyebrow text-mut">{t.address}</dt>
              <dd className="mt-2">
                {company.street}, {company.postcode} {company.city}, {d.common.country}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-mut">{t.register}</dt>
              <dd className="mt-2">{company.register}</dd>
            </div>
            <div>
              <dt className="eyebrow text-mut">{t.support}</dt>
              <dd className="mt-2">
                <a href={`mailto:${links.supportEmail}`} data-track="contact_click" data-track-location="about" className="underline underline-offset-4">
                  {links.supportEmail}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <a href={links.imprint} target="_blank" rel="noopener noreferrer" className="link-arrow">
                {t.imprint} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </dl>
        </div>
      </section>
      <AosInit />
    </>
  );
}
