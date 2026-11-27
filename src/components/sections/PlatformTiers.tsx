import Link from "next/link";
import { Building2, Plus, Server, UserRound, BadgeCheck } from "lucide-react";
import { Kicker } from "@/components/ui/Kicker";
import { foundationLayers, infrastructure, invariant, tiers } from "@/content/reference";

const icons = [Server, Building2, UserRound, BadgeCheck];
const tones = ["bg-ink text-paper", "bg-violet text-paper", "bg-paper text-ink", "bg-amber text-ink"];

export function PlatformTiers({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section aria-labelledby={withHeading ? "tiers-title" : undefined} aria-label={withHeading ? undefined : "Participant tiers"} className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="wrap relative">
        {withHeading && (
          <div data-aos="fade-up" className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>Platform architecture</Kicker>
              <h2 id="tiers-title" className="h2 mt-5">Four tiers. Everyone acts in one clear capacity.</h2>
            </div>
            <p className="text-ink/70 lg:col-span-4 lg:col-start-9">
              A shared network works when everyone knows the capacity in which they are acting, so authority never leaks
              from one tier to another.
            </p>
          </div>
        )}

        <ul className={`${withHeading ? "mt-14" : ""} grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
          {tiers.map((t, i) => {
            const Icon = icons[i];
            return (
              <li key={t.code} data-aos="fade-up" data-aos-delay={i * 100} className="card lift group flex flex-col overflow-hidden">
                <div className={`relative flex items-end justify-between p-7 pb-6 ${tones[i]}`}>
                  <div>
                    <p className="font-display text-5xl font-bold leading-none">{t.code}</p>
                    <p className="mt-2 text-sm font-bold uppercase tracking-wider opacity-75">{t.name}</p>
                  </div>
                  <Icon size={44} strokeWidth={1.5} className="opacity-80 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-semibold leading-tight">{t.headline}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink/70">{t.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {t.tags.map((tag) => (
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
            <span className="tagline mb-2 flex">The universal invariant</span>
            {invariant}
          </p>
          <Link href="/network" className="btn btn-amber shrink-0">
            See all 17 business profiles
          </Link>
        </div>

        <details className="group mt-6 bg-paper-2 px-7 md:px-10">
          <summary className="flex items-center justify-between gap-4 py-6">
            <span className="font-display text-2xl font-semibold">For technical readers: what sits underneath</span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper">
              <Plus className="chev" size={20} aria-hidden="true" />
            </span>
          </summary>
          <div className="grid gap-10 pb-10 lg:grid-cols-12">
            <ol className="space-y-3 lg:col-span-7">
              {foundationLayers.map((l, i) => (
                <li key={l.name} className="flex gap-4 bg-paper p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet text-sm font-bold text-paper">{i + 1}</span>
                  <span>
                    <span className="font-bold">{l.name}</span> <span className="text-ink/70">· {l.role}. {l.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-ink/75">Cryptographic commitments connect digital records to their evidence; legal authority and contractual acceptance are evaluated separately.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {infrastructure.map((x) => (
                  <li key={x} className="rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold">
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="/platform" className="link-arrow mt-6">
                Read the platform page
              </Link>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
