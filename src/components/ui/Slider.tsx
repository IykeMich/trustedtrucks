"use client";

import { Children, useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fmt } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Embla-based slider (the engine behind shadcn/ui Carousel). Keyboard: arrow keys when focused.
export function Slider({
  children,
  label,
  labels,
  slideClass = "basis-full",
  autoplay = 0,
  fade = false,
  loop = true,
  controls = "below",
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  label: string;
  labels: Dictionary["common"]["slider"];
  slideClass?: string;
  autoplay?: number;
  fade?: boolean;
  loop?: boolean;
  controls?: "below" | "none";
  tone?: "light" | "dark";
  className?: string;
}) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const plugins = [
    ...(autoplay && !reduced ? [Autoplay({ delay: autoplay, stopOnInteraction: false, stopOnMouseEnter: true })] : []),
    ...(fade ? [Fade()] : []),
  ];
  const [ref, api] = useEmblaCarousel({ loop, align: "start", duration: fade ? 30 : 45 }, plugins);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setIndex(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  const items = Children.toArray(children);
  const btn =
    tone === "dark"
      ? "border-paper/30 text-paper hover:bg-paper hover:text-ink"
      : "border-ink/20 text-ink hover:bg-ink hover:text-paper";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={className}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div ref={ref} className="overflow-hidden">
        <div className="-ml-5 flex touch-pan-y">
          {items.map((child, i) => (
            <div key={i} role="group" aria-roledescription="slide" aria-label={fmt(labels.slideOf, { n: i + 1, total: items.length })} className={`min-w-0 shrink-0 grow-0 pl-5 ${slideClass}`}>
              {child}
            </div>
          ))}
        </div>
      </div>
      {controls === "below" && count > 1 && (
        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="flex gap-2">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={fmt(labels.goTo, { n: i + 1 })}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-amber" : `w-2.5 ${tone === "dark" ? "bg-paper/30" : "bg-ink/20"}`}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={prev} aria-label={labels.prev} className={`grid h-12 w-12 place-items-center rounded-full border transition-colors ${btn}`}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label={labels.next} className={`grid h-12 w-12 place-items-center rounded-full border transition-colors ${btn}`}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
