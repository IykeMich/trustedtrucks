"use client";

import { useState } from "react";
import Image from "next/image";
import { team } from "@/content/demo";
import teamPhoto from "@/assets/people/team.jpg";

// Horizontal position (% of photo width) of each person, left to right, matching `team` order.
const spots = [13, 26.5, 43, 59, 73, 89];

// Demo team: one AI-generated group photo of fictional people. Hovering a name (or a hotspot) spotlights that person.
export function Team() {
  const [active, setActive] = useState<number | null>(null);
  const x = active === null ? 50 : spots[active];

  return (
    <section aria-labelledby="team-title" className="bg-paper pt-24 md:pt-32">
      <div className="wrap grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="team-title" data-aos="fade-up" className="h2 lg:col-span-6">
          The people behind the network.
        </h2>
        <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-5 lg:col-start-8">
          <p className="text-ink/70">Dispatchers, engineers and finance people who have worked the road themselves. Point at anyone to meet them.</p>
          <p className="mt-2 text-xs text-mut">Demo team: fictional people; AI-generated photo.</p>
        </div>
      </div>

      <div data-aos="mask-up" className="relative mt-12 overflow-hidden">
        <div className="relative aspect-[16/10] md:aspect-[16/8]">
          <Image src={teamPhoto} alt="The TrustedTrucks demo team: six fictional colleagues standing in an office overlooking a truck depot (AI-generated)" fill sizes="100vw" placeholder="blur" className="object-cover" style={{ objectPosition: "50% 30%" }} />
          {/* Spotlight: dims everyone except the active person */}
          <div
            className={`pointer-events-none absolute inset-0 ${active === null ? "opacity-0" : "opacity-100"}`}
            style={{ background: `radial-gradient(ellipse 11% 75% at ${x}% 45%, transparent 0%, transparent 55%, rgba(17,14,24,0.72) 100%)`, transition: "background 500ms ease, opacity 500ms ease" }}
            aria-hidden="true"
          />
          {/* Hotspots on the photo */}
          {team.map((m, i) => (
            <button
              key={m.name}
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(active === i ? null : i)}
              aria-label={`${m.name}, ${m.role}`}
              className="group absolute top-[52%] hidden h-10 w-10 -translate-x-1/2 place-items-center sm:grid"
              style={{ left: `${spots[i]}%` }}
            >
              <span className={`absolute h-10 w-10 rounded-full bg-amber/40 motion-reduce:animate-none ${active === i ? "" : "animate-ping"}`} aria-hidden="true" />
              <span className="relative h-3.5 w-3.5 rounded-full border-2 border-paper bg-amber" aria-hidden="true" />
            </button>
          ))}
          {/* Floating name card */}
          {active !== null && (
            <div className="pointer-events-none absolute bottom-6 hidden -translate-x-1/2 bg-paper px-5 py-4 text-ink shadow-2xl sm:block" style={{ left: `${Math.min(86, Math.max(14, x))}%` }} aria-hidden="true">
              <p className="font-display text-2xl font-semibold leading-tight">{team[active].name}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-violet-ink">{team[active].role}</p>
              <p className="mt-1 max-w-[16rem] text-sm text-ink/70">{team[active].bio}</p>
            </div>
          )}
        </div>
      </div>

      {/* Name strip aligned under the photo */}
      <ul className="on-dark grid grid-cols-2 bg-ink text-paper sm:grid-cols-3 lg:grid-cols-6">
        {team.map((m, i) => (
          <li key={m.name} data-aos="fade-up" data-aos-delay={i * 100} className="border-r border-t border-paper/10 lg:border-t-0">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`relative h-full w-full px-5 py-6 text-left transition-colors ${active === i ? "bg-violet" : "hover:bg-paper/5"}`}
            >
              <span className={`absolute inset-x-0 top-0 h-1 origin-left bg-amber transition-transform duration-300 ${active === i ? "scale-x-100" : "scale-x-0"}`} aria-hidden="true" />
              <span className="block font-display text-xl font-semibold leading-tight">{m.name}</span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-lav">{m.role}</span>
              <span className="mt-2 block text-sm text-paper/60 lg:hidden">{m.bio}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
