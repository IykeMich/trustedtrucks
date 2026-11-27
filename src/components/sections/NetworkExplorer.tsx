"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { EuropeMap } from "@/components/map/EuropeMap";
import { cities, corridors } from "@/content/europe-map";
import { corridorNotes } from "@/content/home";
import { track } from "@/lib/analytics";

// Signature section: Europe as a connected freight network. All routes are illustrative.
export function NetworkExplorer() {
  const [active, setActive] = useState<string | undefined>(undefined);
  const route = corridors.find((r) => r.id === active);
  const from = route && cities[route.from];
  const to = route && cities[route.to];
  const note = route && (corridorNotes[route.id] ?? { lane: `${from!.country} → ${to!.country}`, story: "An illustrative corridor in the demo network." });

  return (
    <section aria-labelledby="net-title" className="on-dark relative isolate overflow-hidden bg-night text-paper">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_62%_45%,rgba(120,80,206,0.28),transparent_70%)]" aria-hidden="true" />
      <div className="wrap relative grid min-h-[100svh] items-center gap-10 py-24 lg:grid-cols-12 lg:py-28">
        <div data-aos="fade-right" className="relative z-10 lg:col-span-4">
          <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">Europe, connected</p>
          <h2 id="net-title" className="h2 mt-4">Many roads. One network.</h2>
          <p className="mt-5 max-w-md text-paper/75">
            Twelve hubs and eight corridors from the demo network. Choose one to follow it across the map, or leave the
            whole network moving.
          </p>

          <div className="mt-8 max-h-[340px] overflow-y-auto border border-paper/15 bg-night/80 backdrop-blur-sm" role="group" aria-label="Illustrative corridors">
            <button
              type="button"
              aria-pressed={!active}
              onClick={() => setActive(undefined)}
              className={`flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-bold uppercase tracking-wider ${!active ? "bg-violet text-paper" : "text-paper/60 hover:text-paper"}`}
            >
              Whole network <span className="text-xs font-semibold normal-case tracking-normal opacity-70">{corridors.length} corridors</span>
            </button>
            {corridors.map((r) => {
              const on = r.id === active;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setActive(r.id);
                    track("corridor_select", { label: r.id });
                  }}
                  className={`flex w-full items-center gap-3 border-t border-paper/10 px-5 py-3.5 text-left transition-colors ${on ? "bg-paper text-ink" : "hover:bg-paper/5"}`}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${on ? "bg-amber" : "bg-lav/60"}`} aria-hidden="true" />
                  <span className="flex-1 font-display text-xl font-semibold">
                    {cities[r.from].name} <span aria-hidden="true">→</span>
                    <span className="sr-only">to</span> {cities[r.to].name}
                  </span>
                  <span className={`text-xs font-semibold ${on ? "text-mut" : "text-paper/45"}`}>≈{r.straightKm} km</span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-paper/55">
            <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" /> Illustrative corridors and vehicles · not live tracking · straight-line distances
          </p>
        </div>

        <div data-aos="zoom-in" data-aos-delay="200" className="relative lg:col-span-8">
          <div className="relative -mx-[var(--gutter)] lg:-mr-[calc(var(--gutter)*3)] lg:ml-0">
            <EuropeMap variant="dark" active={active} className="w-full" fade="radial-gradient(ellipse 70% 72% at 52% 48%, #000 55%, transparent 100%)" />
          </div>
          {route && from && to && note && (
            <div className="absolute bottom-2 right-0 max-w-xs bg-paper p-5 text-ink shadow-2xl sm:bottom-8" aria-live="polite">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-ink">
                <MapPin size={14} aria-hidden="true" /> {note.lane}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold leading-tight">
                {from.name} → {to.name}
              </p>
              <p className="mt-1 text-sm text-ink/70">{note.story}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
