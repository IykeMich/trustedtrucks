// CSS-only infinite marquee. Content is duplicated once; the copy is hidden from assistive tech.
// `fade` softens the edges; set false for an edge-to-edge strip.
export function Marquee({ children, speed = "40s", className = "", fade = false }: { children: React.ReactNode; speed?: string; className?: string; fade?: boolean }) {
  return (
    <div className={`marquee-wrap overflow-hidden ${fade ? "[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" : ""} ${className}`}>
      <div className="marquee" style={{ "--speed": speed } as React.CSSProperties}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
