import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { links } from "@/content/site";
import { getI18n } from "@/i18n/server";

const join = { href: links.join, target: "_blank", rel: "noopener noreferrer" } as const;

// Four audiences, four different treatments: full-height photo, wide photo + text, violet type panel, evidence diagram.
export async function AudienceMosaic() {
  const { t: d, photos } = await getI18n();
  const t = d.audiences;
  return (
    <section aria-labelledby="aud-title" className="bg-paper py-24 md:py-32">
      <div className="wrap">
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <h2 id="aud-title" className="h2">{t.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-ink/70">{t.body}</p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* Carriers: tall photo, text over image */}
          <a {...join} data-track="audience_cta_click" data-track-label="carriers" data-aos="fade-up" data-aos-delay="0" className="group relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden p-8 text-paper on-dark lg:col-span-5 lg:row-span-2 lg:min-h-[760px] sm:p-10">
            <Image src={photos.timber.src} alt={photos.timber.alt} fill sizes="(min-width:1024px) 40vw, 100vw" placeholder="blur" className="zoom-img -z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-transparent" />
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">{t.carriers.kicker}</p>
            <p className="mt-3 font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] font-bold leading-[1.02]">{t.carriers.line}</p>
            <ul className="mt-6 space-y-2 text-paper/85">
              {t.carriers.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <span className="mt-8 inline-flex items-center gap-2 font-bold">
              {t.carriers.cta} <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>

          {/* Shippers: wide image band with text beside */}
          <a {...join} data-track="audience_cta_click" data-track-label="shippers" data-aos="fade-up" data-aos-delay="100" className="group grid overflow-hidden bg-paper-2 sm:grid-cols-[1.2fr_1fr] lg:col-span-7">
            <div className="relative min-h-[260px] overflow-hidden">
              <Image src={photos.rotterdamSunset.src} alt={photos.rotterdamSunset.alt} fill sizes="(min-width:1024px) 32vw, 100vw" placeholder="blur" className="zoom-img object-cover" />
            </div>
            <div className="flex flex-col justify-between gap-6 p-8">
              <div>
                <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-violet-ink">{t.shippers.kicker}</p>
                <p className="mt-2 font-display text-3xl font-bold leading-tight">{t.shippers.line}</p>
                <p className="mt-3 text-ink/70">{t.shippers.body}</p>
              </div>
              <span className="inline-flex items-center gap-2 font-bold">
                {t.shippers.cta} <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
          </a>

          {/* Forwarders: violet typographic panel with small inset photo */}
          <a {...join} data-track="audience_cta_click" data-track-label="forwarders" data-aos="fade-up" data-aos-delay="250" className="group relative overflow-hidden bg-violet p-8 text-paper on-dark lg:col-span-4">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">{t.forwarders.kicker}</p>
            <p className="mt-2 font-display text-[2.6rem] font-bold leading-[0.95]">{t.forwarders.line}</p>
            <p className="mt-4 max-w-[19rem] text-paper/80">{t.forwarders.body}</p>
            <div className="relative mt-6 ml-auto h-28 w-44 overflow-hidden">
              <Image src={photos.hxWarehouse.src} alt="" fill sizes="180px" className="zoom-img object-cover" style={{ objectPosition: "65% 50%" }} />
            </div>
          </a>

          {/* Partners: evidence diagram on ink */}
          <a {...join} data-track="audience_cta_click" data-track-label="partners" data-aos="fade-up" data-aos-delay="350" className="group bg-ink p-8 text-paper on-dark lg:col-span-3">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-lav">{t.partners.kicker}</p>
            <p className="mt-2 font-display text-2xl font-bold leading-tight">{t.partners.line}</p>
            <ol className="mt-6 space-y-2 text-sm">
              {t.partners.steps.map((s, i, arr) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${i === arr.length - 1 ? "bg-amber" : "border border-lav"}`} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-paper/55">{t.partners.note}</p>
          </a>
        </div>
      </div>
    </section>
  );
}
