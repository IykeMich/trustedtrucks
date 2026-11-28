"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Truck } from "lucide-react";
import { Kicker } from "@/components/ui/Kicker";
import { Credit } from "@/components/media/Photo";
import { localPhotos, type PhotoKey, type PhotoText } from "@/content/media";
import { links } from "@/content/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { track } from "@/lib/analytics";

// One scene per stage: the background crossfades as the load moves along the road.
// Keyed by the stage ids in `workflow.stages`.
const sceneArt: Record<string, { photo: PhotoKey; pos: string }> = {
  discover: { photo: "rotterdamSunset", pos: "50% 55%" },
  quote: { photo: "hxHub", pos: "70% 50%" },
  agree: { photo: "stacks", pos: "50% 50%" },
  execute: { photo: "hxSunrise", pos: "60% 55%" },
  verify: { photo: "hxWarehouse", pos: "60% 50%" },
  settle: { photo: "brenner", pos: "60% 60%" },
};

export function FreightWorkflow({ t, photoText, photoLabel }: { t: Dictionary["workflow"]; photoText: Record<PhotoKey, PhotoText>; photoLabel: string }) {
  const photos = localPhotos(photoText);
  const scenes = Object.fromEntries(Object.entries(sceneArt).map(([id, s]) => [id, { photo: photos[s.photo], pos: s.pos }]));
  const workflow = t.stages;
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = workflow[index];
  const last = workflow.length - 1;

  const select = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(last, i));
    setIndex(next);
    if (focus) tabs.current[next]?.focus();
    track("workflow_stage_select", { label: workflow[next].id });
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: last };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="on-dark relative isolate scroll-mt-16 overflow-hidden bg-plum py-24 text-paper md:py-32">
      {/* Stage backgrounds, stacked; only the active one is visible. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {workflow.map((s, i) => (
          <div key={s.id} className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}>
            <div className={`absolute inset-0 ${i === index ? "kenburns" : ""}`}>
              <Image src={scenes[s.id].photo.src} alt="" fill sizes="100vw" placeholder="blur" className="object-cover" style={{ objectPosition: scenes[s.id].pos }} />
            </div>
          </div>
        ))}
        {/* Controlled overlay: deep plum behind the copy, opening slightly towards the record card. */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(30,22,48,0.96)_0%,rgba(30,22,48,0.86)_45%,rgba(30,22,48,0.62)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-plum to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-plum to-transparent" />
      </div>
      <div className="wrap">
        <div data-aos="fade-up" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker n="03" className="text-lav">{t.kicker}</Kicker>
            <h2 id="workflow-title" className="h2 mt-6">{t.title}</h2>
          </div>
          <p className="self-end text-[0.98rem] leading-relaxed text-paper/70 lg:col-span-4 lg:col-start-9">{t.intro}</p>
        </div>

        {/* Route line: the tabs sit on it; the amber dot marks where the load is. */}
        {/* --r = half a step circle (h-10 → 20px, sm:h-12 → 24px); used to centre the truck on the first and last circles. */}
        <div data-aos="fade" data-aos-delay="150" className="relative mt-20 [--r:20px] sm:[--r:24px]">
          {/* The road: asphalt band with lane markings; the truck drives to the selected stage. */}
          <div className="absolute inset-x-0 top-3.25 h-3.5 bg-night sm:top-4.25" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(244,242,237,0.5)_0_14px,transparent_14px_28px)]" />
          </div>
          <div
            className="absolute -top-9 z-10 -translate-x-1/2 text-amber transition-[left] duration-700 ease-out motion-reduce:transition-none"
            // Truck position = centre of the selected circle. The first and last circles hug the edges (items-start /
            // items-end); the others are centred in their grid cell, so step i sits at (i + 0.5) / steps of the width.
            style={{ left: index === 0 ? "var(--r)" : index === last ? "calc(100% - var(--r))" : `${((index + 0.5) / workflow.length) * 100}%` }}
            aria-hidden="true"
          >
            <Truck size={30} strokeWidth={2.2} />
          </div>
          <div role="tablist" aria-label={t.tablist} className="relative grid grid-cols-6" onKeyDown={onKey}>
            {workflow.map((s, i) => {
              const selected = i === index;
              const done = i < index;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={selected}
                  aria-controls="workflow-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`group flex flex-col gap-3 text-left ${i === last ? "items-end text-right" : i > 0 ? "items-center text-center" : "items-start"}`}
                >
                  <span
                    className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full transition-all duration-300 sm:h-12 sm:w-12 ${
                      selected ? "scale-110 ring-[3px] ring-amber" : done ? "ring-2 ring-lav" : "ring-1 ring-paper/40 group-hover:ring-paper/80"
                    }`}
                  >
                    <Image src={scenes[s.id].photo.src} alt="" fill sizes="48px" className={`object-cover transition-all duration-300 ${selected ? "" : "grayscale group-hover:grayscale-0"}`} style={{ objectPosition: scenes[s.id].pos }} />
                    <span className={`absolute inset-0 ${selected ? "bg-night/45" : "bg-plum/60 group-hover:bg-plum/30"}`} />
                    <span className="relative font-display text-sm font-bold text-paper">0{i + 1}</span>
                  </span>
                  <span className={`hidden text-sm font-semibold sm:block ${selected ? "text-paper" : "text-paper/55 group-hover:text-paper/85"}`}>
                    {s.verb}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="workflow-panel" role="tabpanel" aria-labelledby={`tab-${stage.id}`} className="mt-14 grid gap-12 lg:grid-cols-12">
          <div data-aos="fade-up" data-aos-delay="250" className="lg:col-span-7">
            <p className="eyebrow text-lav">
              {String(index + 1).padStart(2, "0")} · {stage.verb} <span className="text-paper/40">/ {stage.phase}</span>
            </p>
            <h3 className="mt-5 text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{stage.title}</h3>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-paper/75">{stage.body}</p>

            <dl className="mt-9 grid gap-8 border-t border-paper/15 pt-7 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-mut-dark">{t.who}</dt>
                <dd className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.98rem]">
                  {stage.participants.map((p, i) => (
                    <span key={p}>
                      {p}
                      {i < stage.participants.length - 1 && <span className="ml-3 text-paper/30" aria-hidden="true">/</span>}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-mut-dark">{t.changes}</dt>
                <dd className="mt-3 text-[0.98rem] leading-relaxed text-amber">{stage.outcome}</dd>
              </div>
            </dl>

            <div className="mt-10 flex items-center gap-3">
              <button type="button" onClick={() => select(index - 1)} disabled={index === 0} className="btn btn-line px-4! text-paper disabled:opacity-30">
                <ArrowLeft size={16} aria-hidden="true" />
                <span className="sr-only">{t.prev}</span>
              </button>
              <button type="button" onClick={() => select(index + 1)} disabled={index === last} className="btn btn-line text-paper disabled:opacity-30">
                {t.next} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* The shared record fills in as the load moves. */}
          <aside data-aos="fade-left" data-aos-delay="350" aria-label={t.recordLabel} className="lg:col-span-5">
            <div className="border-t-4 border-amber bg-paper text-ink">
              <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
                <p className="font-mono text-sm">TT / 00241</p>
                <p className="eyebrow text-mut">{t.illustrative}</p>
              </div>
              <div className="grid grid-cols-2 border-b border-ink/10 px-5 py-4 font-mono text-xs">
                <p>
                  <span className="block uppercase text-mut">{t.origin}</span>{t.originCity}
                </p>
                <p>
                  <span className="block uppercase text-mut">{t.destination}</span>{t.destinationCity}
                </p>
              </div>
              <ol className="px-5 py-3">
                {workflow.map((s, i) => (
                  <li
                    key={s.id}
                    className={`flex items-start gap-3 py-2.5 text-sm transition-opacity duration-300 ${i <= index ? "opacity-100" : "opacity-30"}`}
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${i === index ? "bg-amber" : i < index ? "bg-violet" : "border border-ink/40"}`}
                      aria-hidden="true"
                    />
                    <span className="flex-1">{s.record}</span>
                    <span className="sr-only">{i < index ? t.recorded : i === index ? t.current : t.notYet}</span>
                  </li>
                ))}
              </ol>
            </div>
            <a
              href={links.simulators}
              target="_blank"
              rel="noopener noreferrer"
              data-track="simulator_click"
              data-track-location="workflow"
              className="link-arrow mt-6 text-lav"
            >
              {t.simulators} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Credit photo={scenes[stage.id].photo} label={photoLabel} className="mt-6 text-paper/45" />
          </aside>
        </div>
      </div>
    </section>
  );
}
