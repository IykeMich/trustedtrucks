"use client";

import { useRef, type DetailsHTMLAttributes, type MouseEvent } from "react";

// <details> whose height animates when it opens AND closes, in every browser (native details snaps shut).
export function SmoothDetails(props: DetailsHTMLAttributes<HTMLDetailsElement>) {
  const ref = useRef<HTMLDetailsElement>(null);
  const anim = useRef<Animation | null>(null);

  const onClick = (e: MouseEvent<HTMLDetailsElement>) => {
    const d = ref.current;
    const summary = (e.target as Element).closest("summary");
    if (!d || !summary || summary.parentElement !== d) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // native instant toggle
    e.preventDefault();

    const start = d.offsetHeight; // includes any running animation, so reversing mid-way doesn't jump
    anim.current?.cancel();
    const opening = !d.open || d.dataset.closing === "1";
    delete d.dataset.closing;
    d.open = true;
    const end = opening ? d.offsetHeight : summary.offsetHeight + (d.offsetHeight - d.clientHeight);
    if (!opening) d.dataset.closing = "1";

    d.style.overflow = "hidden";
    const a = d.animate({ height: [`${start}px`, `${end}px`] }, { duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    anim.current = a;
    a.onfinish = () => {
      if (d.dataset.closing === "1") {
        d.open = false;
        delete d.dataset.closing;
      }
      d.style.overflow = "";
      anim.current = null;
    };
  };

  return <details ref={ref} {...props} onClick={onClick} />;
}
