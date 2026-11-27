import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { AosInit } from "@/components/ui/AosInit";
import { rich } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.credits.meta, alternates: alternates("/credits") };
}

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline underline-offset-2" } as const;

export default async function CreditsPage() {
  const { t: d, photos } = await getI18n();
  const t = d.credits;
  return (
    <>
      <PageHeader
        path="/credits"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
      />
      <section aria-label={t.listLabel} className="bg-paper pb-24 md:pb-32">
        <div className="wrap">
          <ul className="border-t-2 border-ink">
            {Object.values(photos).map((p) => (
              <li key={p.source} className="grid gap-5 border-b border-ink/15 py-7 sm:grid-cols-[10rem_1fr] md:grid-cols-[12rem_1fr_14rem]">
                <Image src={p.src} alt="" sizes="12rem" className="aspect-[4/3] h-auto w-full object-cover" placeholder="blur" />
                <div>
                  <p className="font-semibold">{p.caption}</p>
                  <p className="mt-1 text-sm text-ink/70">
                    {p.author} ·{" "}
                    <a href={p.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
                      {p.licence}
                    </a>{" "}
                    ·{" "}
                    <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {t.source}
                    </a>
                  </p>
                </div>
                <p className="eyebrow text-mut sm:col-start-2 md:col-start-3">{p.placement}</p>
              </li>
            ))}
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">{t.mapLabel}</p>
              <p className="text-sm text-ink/80">
                {rich(t.map, {
                  link: (
                    <a href="https://www.naturalearthdata.com/" {...ext}>
                      Natural Earth
                    </a>
                  ),
                })}
              </p>
            </li>
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">{t.videoLabel}</p>
              <p className="text-sm text-ink/80">
                {rich(t.video, {
                  source: (
                    <a href="https://commons.wikimedia.org/wiki/File:Motorway_A40_-_on_bridge_above_the_traffic.webm" {...ext}>
                      Wikimedia Commons
                    </a>
                  ),
                  licence: (
                    <a href="https://creativecommons.org/licenses/by/3.0/" {...ext} rel="noopener noreferrer license">
                      CC BY 3.0
                    </a>
                  ),
                })}
              </p>
            </li>
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">{t.peopleLabel}</p>
              <p className="text-sm text-ink/80">{t.people}</p>
            </li>
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">{t.brandLabel}</p>
              <p className="text-sm text-ink/80">{t.brand}</p>
            </li>
          </ul>
        </div>
      </section>
      <AosInit />
    </>
  );
}
