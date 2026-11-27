"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { links } from "@/content/site";

// Full-bleed background video of real motorway freight (A40, Ruhr area; Kathinka Engels, CC BY 3.0, Wikimedia Commons).
// Loads only near the viewport, pauses off-screen, never autoplays under reduced motion or Save-Data.
export function VideoBand() {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return; // poster only
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    setLoad(true);
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section aria-labelledby="video-title" className="on-dark relative isolate flex min-h-[90svh] items-center overflow-hidden bg-night text-paper">
      <video
        ref={ref}
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover"
        poster="/video/a40-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      >
        {load && (
          <>
            <source src="/video/a40-720.webm" type="video/webm" media="(min-width: 1024px)" />
            <source src="/video/a40-480.webm" type="video/webm" />
            <source src="/video/a40-360.mov" type="video/quicktime" />
          </>
        )}
      </video>
      {/* Overlay: violet duotone over the footage, darker where the text sits */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(17,14,24,0.92)_0%,rgba(30,22,48,0.78)_45%,rgba(90,58,166,0.45)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,rgba(17,14,24,0.18)_0_1px,transparent_1px_4px)]" aria-hidden="true" />

      <div className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p data-aos="fade-up" className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">
            A smaller footprint starts with a fuller truck
          </p>
          <h2 id="video-title" data-aos="fade-up" data-aos-delay="100" className="display mt-5 max-w-[12ch]">
            Every kilometre should count.
          </h2>
          <p data-aos="fade-up" data-aos-delay="250" className="lead mt-6 max-w-xl text-paper/85">
            An empty return is a missed connection. Backhaul matching brings available capacity and nearby freight
            together, making better use of the journeys already happening.
          </p>
          <div data-aos="fade-up" data-aos-delay="350" className="mt-9 flex flex-wrap items-center gap-4">
            <a href={links.backhaulSimulator} target="_blank" rel="noopener noreferrer" data-track="simulator_click" data-track-location="video" className="btn btn-amber">
              Try the backhaul simulator <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <button type="button" onClick={toggle} className="btn btn-line text-paper" aria-label={playing ? "Pause background video" : "Play background video"}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {playing ? "Pause video" : "Play video"}
            </button>
          </div>
        </div>

        <div data-aos="fade-left" data-aos-delay="300" className="border-l-4 border-amber bg-night/70 p-7 backdrop-blur-sm lg:col-span-4 lg:col-start-9">
          <p className="font-display text-[clamp(3.5rem,2.5rem+3vw,5.5rem)] font-bold leading-none text-amber">20–30%</p>
          <p className="mt-3 text-paper/85">
            of heavy goods vehicle kilometres in European road freight are driven empty, according to the TrustedTrucks
            backhaul requirements analysis.
          </p>
        </div>
      </div>

      <p className="absolute bottom-4 right-[var(--gutter)] text-[0.7rem] text-paper/50">
        Video: A40 motorway, Ruhr area ·{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Motorway_A40_-_on_bridge_above_the_traffic.webm" target="_blank" rel="noopener noreferrer" className="underline">
          Kathinka Engels
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer license" className="underline">
          CC BY 3.0
        </a>
      </p>
    </section>
  );
}
