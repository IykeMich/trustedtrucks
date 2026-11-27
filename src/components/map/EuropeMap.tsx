import type { CSSProperties } from "react";
import { MAP_H, MAP_W, cities, corridors, type CityId } from "@/content/europe-map";

type Variant = "dark" | "light";

const palette = {
  dark: { route: "#cdb7f5", glow: "#7850ce", node: "#f4f2ed", label: "#cdb7f5", dim: 0.35 },
  light: { route: "#7850ce", glow: "#cdb7f5", node: "#16151b", label: "#16151b", dim: 0.28 },
} as const;

// Decorative/explanatory map. Corridors are illustrative, never live tracking; callers must say so in visible text.
export function EuropeMap({
  variant,
  names,
  active,
  className = "",
  labels = true,
  trucks = true,
  fade = "radial-gradient(ellipse 72% 72% at 50% 50%, #000 52%, transparent 100%)",
}: {
  variant: Variant;
  /** City labels in the current language. */
  names: Record<CityId, string>;
  active?: string;
  className?: string;
  labels?: boolean;
  trucks?: boolean;
  /** CSS mask: the land is clipped at the viewBox, so edges must fade out. */
  fade?: string;
}) {
  const c = palette[variant];
  const activeCities = new Set<CityId>();
  for (const r of corridors) if (!active || r.id === active) activeCities.add(r.from).add(r.to);

  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${MAP_W} / ${MAP_H}`, maskImage: fade, WebkitMaskImage: fade }} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- static vector, already optimal; next/image adds nothing for SVG */}
      <img
        src={`/map/europe-${variant}.svg`}
        alt=""
        width={MAP_W}
        height={MAP_H}
        className="absolute inset-0 h-full w-full select-none"
        decoding="async"
        fetchPriority="low"
      />
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full overflow-visible">
        {corridors.map((r, i) => {
          const on = !active || r.id === active;
          return (
            <g key={r.id} style={{ opacity: on ? 1 : c.dim, transition: "opacity 400ms ease" }}>
              <path d={r.d} fill="none" stroke={c.glow} strokeWidth={on && active ? 10 : 7} strokeLinecap="round" opacity={0.22} />
              <path d={r.d} fill="none" stroke={c.route} strokeWidth={1.4} strokeLinecap="round" opacity={0.55} />
              <path d={r.d} fill="none" stroke={c.route} strokeWidth={2.2} strokeLinecap="round" className="route-flow" />
              {trucks && on && (
                <circle
                  r={5}
                  cx={0}
                  cy={0}
                  fill="#ffad00"
                  stroke={variant === "dark" ? "#110e18" : "#f4f2ed"}
                  strokeWidth={2}
                  className="truck"
                  style={{ offsetPath: `path("${r.d}")`, "--dur": `${10 + i * 2.5}s`, "--delay": `${-i * 3}s` } as CSSProperties}
                />
              )}
            </g>
          );
        })}

        {(Object.keys(cities) as CityId[]).map((id) => {
          const city = cities[id];
          const on = activeCities.has(id);
          const below = ["munich", "milan", "lyon", "vienna", "barcelona", "paris", "antwerp"].includes(id);
          const left = ["lyon", "antwerp", "paris", "barcelona", "rotterdam"].includes(id);
          return (
            <g key={id} style={{ opacity: on ? 1 : 0.4, transition: "opacity 400ms ease" }}>
              {on && <circle cx={city.x} cy={city.y} r={5} fill={c.route} className="node-pulse" />}
              <circle cx={city.x} cy={city.y} r={5.5} fill={variant === "dark" ? "#110e18" : "#f4f2ed"} stroke={c.node} strokeWidth={2} />
              <circle cx={city.x} cy={city.y} r={2} fill={c.node} />
              {labels && (
                <text
                  x={city.x + (left ? -12 : 12)}
                  y={city.y + (below ? 22 : -12)}
                  textAnchor={left ? "end" : "start"}
                  fill={c.label}
                  style={{ font: "600 15px var(--font-manrope), sans-serif", letterSpacing: "0.1em" }}
                >
                  {names[id].toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
