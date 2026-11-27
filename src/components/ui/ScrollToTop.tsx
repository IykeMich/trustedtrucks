"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

const R = 18; // ring radius in a 40×40 box
const C = 2 * Math.PI * R;

// Small floating "back to top" button. Appears after the first screen; the amber ring fills with scroll progress.
export function ScrollToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(window.scrollY > window.innerHeight * 0.8);
      // Written straight to the DOM so scrolling doesn't re-render React every frame.
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - (max > 0 ? Math.min(1, window.scrollY / max) : 0))));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    // The button hides at the top; hand keyboard focus to the content instead of losing it.
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid h-10 w-10 place-items-center rounded-full bg-ink text-paper shadow-[0_8px_24px_-6px_rgba(17,14,24,0.5)] transition-[opacity,transform,background-color] duration-300 hover:bg-violet-ink md:right-6 md:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r={R} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={2} />
        <circle ref={ring} cx="20" cy="20" r={R} fill="none" stroke="#ffad00" strokeWidth={2} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <ArrowUp size={16} strokeWidth={2.4} className="relative transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
    </button>
  );
}
