import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlatformTiers } from "@/components/sections/PlatformTiers";
import { FaqList } from "@/components/sections/FaqList";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";
import { fmt } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.platform.meta, alternates: alternates("/platform") };
}

// Source: https://www.trustedtrucks.com/command-center (fetched 27 Nov 2026). Text is `platform` in the dictionary.
export default async function PlatformPage() {
  const { t: d } = await getI18n();
  const t = d.platform;
  return (
    <>
      <PageHeader
        path="/platform"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
      />

      <section aria-labelledby="cc-title" className="on-dark bg-plum py-24 text-paper md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-lav">{t.ccEyebrow}</p>
            <h2 id="cc-title" className="h2 mt-6">{t.ccTitle}</h2>
            <p className="mt-6 text-paper/75">{t.ccBody}</p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {t.modules.map((m, i) => (
              <li key={m.name} className="grid grid-cols-[2.5rem_1fr] border-t border-paper/15 py-5">
                <span className="font-mono text-xs leading-7 text-mut-dark">0{i + 1}</span>
                <span>
                  <span className="block text-xl font-semibold tracking-tight">{m.name}</span>
                  <span className="text-paper/65">{m.detail}</span>
                </span>
              </li>
            ))}
            <li className="border-t border-paper/15 pt-5 text-sm text-mut-dark">
              {t.modulesNote}
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="controls-title" className="bg-paper-2 py-24 md:py-32">
        <div className="wrap">
          <h2 id="controls-title" className="h2 max-w-[18ch]">{t.controlsTitle}</h2>
          <ol className="mt-14 grid border-t-2 border-ink md:grid-cols-2">
            {t.controls.map((c, i) => (
              <li key={c.title} className={`border-b border-ink/15 py-8 md:pr-10 ${i % 2 ? "md:border-l md:pl-10" : ""}`}>
                <p className="font-mono text-xs uppercase text-violet-ink">{fmt(t.controlLabel, { n: `0${i + 1}` })}</p>
                <h3 className="h3 mt-3">{c.title}</h3>
                <p className="mt-2 text-ink/70">{c.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-ink/75">{t.pt0}</p>
        </div>
      </section>

      <PlatformTiers withHeading={false} />

      <section aria-labelledby="pq-title" className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="pq-title" className="h3">{t.faqTitle}</h2>
            <a href={links.commandCentre} target="_blank" rel="noopener noreferrer" className="link-arrow mt-5">
              {t.faqLink} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={d.faq.command} />
          </div>
        </div>
      </section>
      <AosInit />
    </>
  );
}
