import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { photos } from "@/content/media";
import { links } from "@/content/site";

const join = { href: links.join, target: "_blank", rel: "noopener noreferrer" } as const;

// Four audiences, four different treatments: full-height photo, wide photo + text, violet type panel, evidence diagram.
export function AudienceMosaic() {
  return (
    <section aria-labelledby="aud-title" className="bg-paper py-24 md:py-32">
      <div className="wrap">
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <h2 id="aud-title" className="h2">Who it serves. Four ways into the same record.</h2>
          <p className="mx-auto mt-5 max-w-xl text-ink/70">
            Seventeen business profiles take part. These are the four that move most of Europe’s freight, and what each
            gets from the network.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* Carriers: tall photo, text over image */}
          <a {...join} data-track="audience_cta_click" data-track-label="carriers" data-aos="fade-up" data-aos-delay="0" className="group relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden p-8 text-paper on-dark lg:col-span-5 lg:row-span-2 lg:min-h-[760px] sm:p-10">
            <Image src={photos.timber.src} alt={photos.timber.alt} fill sizes="(min-width:1024px) 40vw, 100vw" placeholder="blur" className="zoom-img -z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-transparent" />
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">Carriers & fleets</p>
            <p className="mt-3 font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] font-bold leading-[1.02]">Your truck works hard. Your business should work smarter.</p>
            <ul className="mt-6 space-y-2 text-paper/85">
              <li>Paid on accepted evidence, not on chasing</li>
              <li>Backhaul matching for the way home</li>
              <li>A track record that belongs to you</li>
            </ul>
            <span className="mt-8 inline-flex items-center gap-2 font-bold">
              Join as a carrier <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>

          {/* Shippers: wide image band with text beside */}
          <a {...join} data-track="audience_cta_click" data-track-label="shippers" data-aos="fade-up" data-aos-delay="100" className="group grid overflow-hidden bg-paper-2 sm:grid-cols-[1.2fr_1fr] lg:col-span-7">
            <div className="relative min-h-[260px] overflow-hidden">
              <Image src={photos.rotterdamSunset.src} alt={photos.rotterdamSunset.alt} fill sizes="(min-width:1024px) 32vw, 100vw" placeholder="blur" className="zoom-img object-cover" />
            </div>
            <div className="flex flex-col justify-between gap-6 p-8">
              <div>
                <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-violet-ink">Shippers</p>
                <p className="mt-2 font-display text-3xl font-bold leading-tight">Know where your freight is. Know what happens next.</p>
                <p className="mt-3 text-ink/70">Structured freight sourcing, delivery visibility and Scope 3 carbon context.</p>
              </div>
              <span className="inline-flex items-center gap-2 font-bold">
                Join as a shipper <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
          </a>

          {/* Forwarders: violet typographic panel with small inset photo */}
          <a {...join} data-track="audience_cta_click" data-track-label="forwarders" data-aos="fade-up" data-aos-delay="250" className="group relative overflow-hidden bg-violet p-8 text-paper on-dark lg:col-span-4">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">Forwarders</p>
            <p className="mt-2 font-display text-[2.6rem] font-bold leading-[0.95]">Less chasing. More coordination.</p>
            <p className="mt-4 max-w-[19rem] text-paper/80">Turn a requirement into carriers, quotations and agreed milestones on one shared record.</p>
            <div className="relative mt-6 ml-auto h-28 w-44 overflow-hidden">
              <Image src={photos.hxWarehouse.src} alt="" fill sizes="180px" className="zoom-img object-cover" style={{ objectPosition: "65% 50%" }} />
            </div>
          </a>

          {/* Partners: evidence diagram on ink */}
          <a {...join} data-track="audience_cta_click" data-track-label="partners" data-aos="fade-up" data-aos-delay="350" className="group bg-ink p-8 text-paper on-dark lg:col-span-3">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-lav">Finance & insurance</p>
            <p className="mt-2 font-display text-2xl font-bold leading-tight">Better context starts with better evidence.</p>
            <ol className="mt-6 space-y-2 text-sm">
              {["Agreement", "Accepted delivery", "Audited invoice", "Finalised receivable"].map((s, i, arr) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${i === arr.length - 1 ? "bg-amber" : "border border-lav"}`} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-paper/55">Visible only within the scope a participant grants.</p>
          </a>
        </div>
      </div>
    </section>
  );
}
