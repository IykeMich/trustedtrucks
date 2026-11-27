import Link from "next/link";
import { Building2, Plus, Server, UserRound, BadgeCheck } from "lucide-react";
import { Kicker } from "@/components/ui/Kicker";
import { getI18n } from "@/i18n/server";

const icons = [Server, Building2, UserRound, BadgeCheck];
const tones = ["bg-ink text-paper", "bg-violet text-paper", "bg-paper text-ink", "bg-amber text-ink"];

export async function PlatformTiers({ withHeading = true }: { withHeading?: boolean }) {
  const { t: d, href } = await getI18n();
  const t = d.platformTiers;
  return (
    <section aria-labelledby={withHeading ? "tiers-title" : undefined} aria-label={withHeading ? undefined : t.label} className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="wrap relative">
        {withHeading && (
          <div data-aos="fade-up" className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>{t.kicker}</Kicker>
              <h2 id="tiers-title" className="h2 mt-5">{t.title}</h2>
            </div>
            <p className="text-ink/70 lg:col-span-4 lg:col-start-9">{t.body}</p>
          </div>
        )}

        <ul className={`${withHeading ? "mt-14" : ""} grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
          {d.tiers.map((tier, i) => {
            const Icon = icons[i];
            return (
              <li key={tier.code} data-aos="fade-up" data-aos-delay={i * 100} className="card lift group flex flex-col overflow-hidden">
                <div className={`relative flex items-end justify-between p-7 pb-6 ${tones[i]}`}>
                  <div>
                    <p className="font-display text-5xl font-bold leading-none">{tier.code}</p>
                    <p className="mt-2 text-sm font-bold uppercase tracking-wider opacity-75">{tier.name}</p>
                  </div>
                  <Icon size={44} strokeWidth={1.5} className="opacity-80 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-semibold leading-tight">{tier.headline}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink/70">{tier.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {tier.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-ink/75">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        <div data-aos="fade-up" className="mt-10 flex flex-col gap-4 bg-plum p-8 text-paper on-dark md:flex-row md:items-center md:justify-between md:p-10">
          <p className="font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.2rem)] font-semibold leading-tight">
            <span className="tagline mb-2 flex">{t.invariantLabel}</span>
            {d.invariant}
          </p>
          <Link href={href("/network")} className="btn btn-amber shrink-0">
            {t.profiles}
          </Link>
        </div>

        <details className="group mt-6 bg-paper-2 px-7 md:px-10">
          <summary className="flex items-center justify-between gap-4 py-6">
            <span className="font-display text-2xl font-semibold">{t.techTitle}</span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper">
              <Plus className="chev" size={20} aria-hidden="true" />
            </span>
          </summary>
          <div className="grid gap-10 pb-10 lg:grid-cols-12">
            <ol className="space-y-3 lg:col-span-7">
              {d.foundationLayers.map((l, i) => (
                <li key={l.name} className="flex gap-4 bg-paper p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet text-sm font-bold text-paper">{i + 1}</span>
                  <span>
                    <span className="font-bold">{l.name}</span> <span className="text-ink/70">· {l.role}. {l.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-ink/75">{t.techBody}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {d.infrastructure.map((x) => (
                  <li key={x} className="rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold">
                    {x}
                  </li>
                ))}
              </ul>
              <Link href={href("/platform")} className="link-arrow mt-6">
                {t.platformLink}
              </Link>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
