"use client";

import { useEffect } from "react";
import AOS from "aos";

let started = false;

// Initialises AOS (Animate On Scroll). Rendered at the END of each page, so its effect runs only after that
// page has hydrated; AOS adds classes to elements, and doing that earlier causes React hydration mismatches.
// Disabled under prefers-reduced-motion: AOS then strips its attributes so everything is simply shown.
export function AosInit() {
  useEffect(() => {
    if (!started) {
      started = true;
      AOS.init({
        duration: 900,
        easing: "ease-out-cubic",
        once: true,
        offset: 80,
        disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    } else {
      AOS.refreshHard(); // client-side navigation to another page
    }
  }, []);
  return null;
}
