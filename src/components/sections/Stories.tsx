import Image from "next/image";
import { Play, Quote, Star } from "lucide-react";
import { Slider } from "@/components/ui/Slider";
import { stories, type Story } from "@/content/demo";
import marek from "@/assets/people/marek.jpg";
import tomasz from "@/assets/people/tomasz.jpg";
import claire from "@/assets/people/claire.jpg";
import aylin from "@/assets/people/aylin.jpg";
import henrik from "@/assets/people/henrik.jpg";
import sofia from "@/assets/people/sofia.jpg";

// AI-generated portraits of fictional people (demo only; see content/demo.ts).
const portraits = { marek, tomasz, claire, aylin, henrik, sofia };

// Portrait-led testimonial. Hover, keyboard focus or a tap reveals the full quote and the business result.
function StoryCard({ s }: { s: Story }) {
  return (
    <article
      tabIndex={0}
      aria-label={`${s.name}, ${s.role}`}
      className="group relative isolate aspect-[3/4] cursor-default overflow-hidden bg-ink text-paper outline-offset-4"
    >
      <Image
        src={portraits[s.portrait]}
        alt={`Portrait of ${s.name} (fictional, AI-generated)`}
        fill
        sizes="(min-width:1024px) 30vw, (min-width:640px) 48vw, 85vw"
        placeholder="blur"
        loading="eager" // off-screen slides would otherwise load mid-slide and pop in
        className="-z-10 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110 group-focus:scale-110"
      />
      {/* Resting gradient for the name block */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night/95 via-night/30 to-transparent" />
      {/* Amber line that sweeps across on hover */}
      <span className="absolute inset-x-0 top-0 z-10 h-1.5 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100 group-focus:scale-x-100" aria-hidden="true" />
      {/* Tag steps aside when the story opens, so it never covers the quote */}
      <span className="absolute left-5 top-5 z-10 bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0">{s.tag}</span>

      {/* Resting state: headline + name */}
      <div className="absolute inset-x-0 bottom-0 p-6 transition-all duration-500 group-hover:translate-y-6 group-hover:opacity-0 group-focus:translate-y-6 group-focus:opacity-0">
        <p className="font-display text-[1.7rem] font-semibold leading-[1.05]">{s.headline}</p>
        <p className="mt-4 font-bold">{s.name}</p>
        <p className="text-sm text-paper/70">{s.role}</p>
      </div>

      {/* Revealed state: violet panel slides up with the full quote and outcome */}
      {/* overflow-y-auto + mt-auto: bottom-aligned when it fits, scrollable (not clipped at the top) when it doesn't */}
      <div className="absolute inset-0 flex translate-y-full flex-col overflow-y-auto bg-gradient-to-t from-violet-ink via-violet/95 to-violet/80 p-5 sm:p-6 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus:translate-y-0">
        <Quote size={40} className="mt-auto h-8 w-8 shrink-0 text-amber sm:h-10 sm:w-10" aria-hidden="true" />
        <p className="mt-3 text-[0.95rem] leading-relaxed sm:mt-4 sm:text-[1.05rem]">{s.quote}</p>
        {s.metric && (
          <p className="mt-4 border-l-4 border-amber pl-4 sm:mt-6">
            <span className="block font-display text-3xl sm:text-4xl font-bold leading-none text-amber">{s.metric.value}</span>
            <span className="text-sm text-paper/85">{s.metric.label}</span>
          </p>
        )}
        <p className="mt-4 flex items-center justify-between gap-3 border-t border-paper/25 pt-3 sm:mt-6 sm:pt-4">
          <span>
            <span className="block font-bold">{s.name}</span>
            <span className="text-xs text-paper/75">{s.role}</span>
          </span>
          <span className="flex gap-0.5 text-amber" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} fill="currentColor" aria-hidden="true" />
            ))}
          </span>
        </p>
      </div>
    </article>
  );
}

export function Stories() {
  return (
    <section id="testimonials" aria-labelledby="stories-title" className="bg-paper py-24 md:py-32">
      {/* Featured testimonial: portrait with video placement, oversized quote */}
      <div className="grid lg:grid-cols-12">
        <div data-aos="mask" className="group relative min-h-[460px] overflow-hidden lg:col-span-7 lg:min-h-[680px]">
          <Image src={marek} alt="Portrait of Marek Nowak beside his lorry (fictional, AI-generated)" fill sizes="(min-width:1024px) 58vw, 100vw" placeholder="blur" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" style={{ objectPosition: "30% 40%" }} />
          <div className="absolute inset-0 bg-gradient-to-tr from-night/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-4 bg-paper/95 p-3 pr-6 sm:bottom-10 sm:left-10" role="note" aria-label="Video testimonial placement (demo)">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-amber text-ink transition-transform duration-300 group-hover:scale-110">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold leading-tight">Marek’s story · 2:14</span>
              <span className="block text-xs text-mut">Video testimonial placement (demo)</span>
            </span>
          </div>
        </div>
        <div data-aos="fade-left" data-aos-delay="300" className="wrap flex flex-col justify-center py-14 lg:col-span-5 lg:py-0 lg:pl-14">
          <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-violet-ink">Testimonials · behind every shipment is a person</p>
          <p className="mt-3 flex gap-1 text-amber" aria-label="Rated 5 out of 5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="currentColor" aria-hidden="true" />
            ))}
          </p>
          <blockquote id="stories-title" className="mt-6 font-display text-[clamp(2rem,1.3rem+2.2vw,3.3rem)] font-semibold leading-[1.05]">
            “We used to wait ten days for paperwork before we could send an invoice. Now it goes out the same afternoon.”
          </blockquote>
          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6">
            <p>
              <span className="block font-display text-2xl font-semibold leading-tight">Marek Nowak</span>
              <span className="text-sm text-mut">Owner-operator · Nowak Transport, Poznań</span>
            </p>
            <p className="border-l-4 border-amber pl-4">
              <span className="block font-display text-4xl font-bold leading-none">10 → 0</span>
              <span className="text-sm text-mut">days from delivery to invoice</span>
            </p>
          </div>
        </div>
      </div>

      <div className="wrap mt-20">
        <div data-aos="fade-up" className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,1.3rem+1.6vw,2.8rem)] font-semibold leading-tight">What truckers, shippers and partners say</h2>
            <p className="mt-2 text-ink/65">Hover or tap a face to read their story.</p>
          </div>
          <p className="text-xs text-mut">Demo content: fictional people and companies; portraits are AI-generated.</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="150" className="mt-10">
        <Slider label="Testimonials (demo)" slideClass="basis-[82%] sm:basis-1/2 lg:basis-1/3" autoplay={5000}>
          {stories.map((s) => (
            <StoryCard key={s.name} s={s} />
          ))}
        </Slider>
        </div>
      </div>
    </section>
  );
}
