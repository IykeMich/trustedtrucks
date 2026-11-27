"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Package, Truck, Route } from "lucide-react";
import { photos, type Photo } from "@/content/media";
import { links } from "@/content/site";

type Slide = { photo: Photo; position: string; mobilePosition?: string; flip?: boolean; tag: string; title: React.ReactNode; body: string };

const slides: Slide[] = [
  {
    photo: photos.hxSunrise,
    position: "60% 55%",
    tag: "The digital infrastructure for European freight",
    title: (
      <>
        Freight moves the world. <span className="text-amber">Trust</span> moves freight forward.
      </>
    ),
    body: "TrustedTrucks connects the people, agreements and evidence behind every freight journey, from the first quotation to the final payment.",
  },
  {
    photo: photos.driverCab,
    position: "100% 40%",
    mobilePosition: "39% 40%",
    flip: true, // mirrored so the driver sits on the right, clear of the copy
    tag: "For the people behind the wheel",
    title: (
      <>
        You drive the load. <span className="text-amber">The record keeps up.</span>
      </>
    ),
    body: "Proof of delivery, documents and exceptions are captured as the job happens, so the paperwork is finished when the drive is.",
  },
  {
    photo: photos.hxEurope,
    position: "60% 50%",
    tag: "Europe, connected",
    title: (
      <>
        Every move. <span className="text-amber">Connected.</span>
      </>
    ),
    body: "Shippers, carriers and forwarders across Europe in one permissioned network, with shared visibility, verified evidence and payment on accepted delivery.",
  },
  {
    photo: photos.hxHub,
    position: "70% 50%",
    tag: "For carriers and forwarders",
    title: (
      <>
        Paid on evidence. <span className="text-amber">Not on chasing.</span>
      </>
    ),
    body: "Accepted delivery evidence feeds the entitlement and the invoice directly, which shortens the distance between arriving and being paid.",
  },
];

const roles = [
  { icon: Package, label: "I ship freight", sub: "Shippers & cargo owners" },
  { icon: Truck, label: "I move freight", sub: "Carriers & fleets" },
  { icon: Route, label: "I coordinate freight", sub: "Forwarders & agencies" },
];

export function HeroSlider() {
  const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [ref, api] = useEmblaCarousel({ loop: true, duration: 55 }, [Fade(), ...(reduced ? [] : [Autoplay({ delay: 7000, stopOnInteraction: false })])]);
  const [index, setIndex] = useState(0);
  // The outgoing slide keeps its zoom and fades its copy out while the cross-fade runs, instead of snapping.
  // A list, so back-to-back changes don't cut an earlier fade short.
  const [leaving, setLeaving] = useState<number[]>([]);

  useEffect(() => {
    if (!api) return;
    const on = () => {
      const prev = api.previousScrollSnap();
      const sel = api.selectedScrollSnap();
      setLeaving((l) => [...l.filter((x) => x !== sel && x !== prev), prev]);
      setTimeout(() => setLeaving((l) => l.filter((x) => x !== prev)), 2200); // outlasts the fade tail
      setIndex(sel);
      // Buttons/dots don't reset Embla's autoplay timer; without this it can fire right after a click (double jump).
      api.plugins().autoplay?.reset();
    };
    api.on("select", on);
    return () => {
      api.off("select", on);
    };
  }, [api]);
  const go = useCallback((i: number) => api?.scrollTo(i), [api]);

  return (
    <section aria-roledescription="carousel" aria-label="Introduction" className="on-dark relative bg-night text-paper">
      <div ref={ref} className="overflow-hidden">
        <div className="flex">
          {slides.map((s, i) => (
            <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} className={`relative min-w-0 shrink-0 grow-0 basis-full ${index === i ? "is-active" : leaving.includes(i) ? "is-leaving" : ""}`}>
              <div className="relative flex min-h-[100svh] items-center overflow-hidden pb-56 pt-36 md:pb-48">
                <div className={`absolute inset-0 ${index === i || leaving.includes(i) ? "kenburns" : ""}`}>
                  <Image src={s.photo.src} alt={s.photo.alt} fill sizes="100vw" preload={i === 0} placeholder="blur" className={`object-cover [object-position:var(--pos-m)] md:[object-position:var(--pos)] ${s.flip ? "-scale-x-100" : ""}`} style={{ "--pos": s.position, "--pos-m": s.mobilePosition ?? s.position } as React.CSSProperties} />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,14,24,0.92)_0%,rgba(17,14,24,0.7)_42%,rgba(17,14,24,0.15)_80%)]" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/90 to-transparent" />
                {/* Edge fades keep the header and the side counter readable over bright photos. */}
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/60 to-transparent" />
                <div className="absolute inset-y-0 right-0 hidden w-48 bg-gradient-to-l from-night/60 to-transparent md:block" />
                {/* Narrow screens put the photo's bright side behind the copy: darken a little more. */}
                <div className="absolute inset-0 bg-night/40 md:hidden" />
                <div className="slide-copy wrap relative">
                  <p className="tagline">{s.tag}</p>
                  {i === 0 ? (
                    <h1 className="display mt-6 max-w-[14ch]">{s.title}</h1>
                  ) : (
                    <p className="display mt-6 max-w-[14ch]" role="heading" aria-level={2}>
                      {s.title}
                    </p>
                  )}
                  <p className="lead mt-6 max-w-xl text-paper/85">{s.body}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <a href={links.join} target="_blank" rel="noopener noreferrer" data-track="join_network_click" data-track-location={`hero_${i + 1}`} className="btn btn-amber">
                      Join the network <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                    <a href="#workflow" className="btn btn-line text-paper">
                      See how it works <ArrowDown size={18} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide controls */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 xl:block">
        <div className="wrap flex justify-end">
          <div className="pointer-events-auto flex flex-col items-center gap-4">
            <button type="button" onClick={() => api?.scrollPrev()} aria-label="Previous slide" className="grid h-12 w-12 place-items-center rounded-full border border-paper/30 hover:bg-paper hover:text-ink">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <p className="font-display text-lg font-semibold tabular-nums">
              0{index + 1}<span className="text-paper/40"> / 0{slides.length}</span>
            </p>
            <button type="button" onClick={() => api?.scrollNext()} aria-label="Next slide" className="grid h-12 w-12 place-items-center rounded-full border border-paper/30 hover:bg-paper hover:text-ink">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-attached tiles: slide progress on the left, audience entry points on the right. */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="wrap flex flex-col gap-0 md:flex-row md:items-end md:justify-between">
          <div className="mb-6 flex gap-2 md:mb-8">
            {slides.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`} aria-current={i === index} className="relative h-1 w-14 overflow-hidden bg-paper/25">
                <span className={`absolute inset-y-0 left-0 bg-amber ${i === index ? "w-full transition-[width] duration-[7000ms] ease-linear motion-reduce:transition-none" : "w-0"}`} />
              </button>
            ))}
          </div>
          <div className="-mx-[var(--gutter)] grid grid-cols-3 md:mx-0 md:w-[min(720px,60%)]">
            {roles.map((r, i) => (
              <a
                key={r.label}
                href={links.join}
                target="_blank"
                rel="noopener noreferrer"
                data-track="audience_cta_click"
                data-track-label={r.sub}
                className={`group relative flex flex-col justify-between gap-6 p-4 transition-colors sm:p-6 ${i === 1 ? "bg-violet hover:bg-violet-ink" : "bg-night/70 backdrop-blur-sm hover:bg-night"} ${i ? "border-l border-paper/10" : ""}`}
              >
                <span className="flex items-center justify-between">
                  <r.icon size={26} className="text-amber" aria-hidden="true" />
                  <ArrowUpRight size={18} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold leading-tight sm:text-2xl">{r.label}</span>
                  <span className="hidden text-sm opacity-65 sm:block">{r.sub}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
