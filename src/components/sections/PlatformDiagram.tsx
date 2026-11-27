import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { foundationLayers, invariant, tiers } from "@/content/reference";

// Isometric stack of the five foundation layers (top = what users touch, bottom = ledger commitments).
const fills = ["#7850ce", "#5a3aa6", "#3b2b63", "#2a2042", "#16151b"];
const CX = 230, W = 190, H = 86, T = 16, GAP = 66, TOP = 120;

function Plate({ i }: { i: number }) {
  const y = TOP + i * GAP;
  const top = `${CX - W},${y} ${CX},${y - H} ${CX + W},${y} ${CX},${y + H}`;
  const left = `${CX - W},${y} ${CX},${y + H} ${CX},${y + H + T} ${CX - W},${y + T}`;
  const right = `${CX + W},${y} ${CX},${y + H} ${CX},${y + H + T} ${CX + W},${y + T}`;
  return (
    <g className="transition-transform duration-500 hover:-translate-y-2">
      <polygon points={left} fill={fills[i]} />
      <polygon points={left} fill="#000" opacity={0.35} />
      <polygon points={right} fill={fills[i]} />
      <polygon points={right} fill="#000" opacity={0.18} />
      <polygon points={top} fill={fills[i]} stroke={i === 4 ? "#ffad00" : "rgba(244,242,237,0.25)"} strokeWidth={i === 4 ? 2 : 1} />
      {/* grid hint on the top face */}
      <path d={`M${CX - W / 2} ${y - H / 2}L${CX + W / 2} ${y + H / 2}M${CX + W / 2} ${y - H / 2}L${CX - W / 2} ${y + H / 2}`} stroke="rgba(244,242,237,0.12)" />
      <line x1={CX + W} y1={y} x2={CX + W + 40} y2={y} stroke="#16151b" strokeOpacity={0.35} />
      <text x={CX + W + 48} y={y - 4} style={{ font: "700 22px var(--font-barlow), sans-serif" }} fill="#16151b">
        {foundationLayers[i].name.toUpperCase()}
      </text>
      <text x={CX + W + 48} y={y + 17} style={{ font: "500 13px var(--font-manrope), sans-serif" }} fill="#6b6672">
        {foundationLayers[i].role}
      </text>
    </g>
  );
}

export function PlatformDiagram() {
  return (
    <section aria-labelledby="arch-title" className="relative overflow-hidden bg-paper-2 py-24 md:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <figure data-aos="zoom-in" className="lg:col-span-7">
          <svg viewBox="0 0 640 520" className="w-full" role="img" aria-labelledby="arch-desc">
            <desc id="arch-desc">
              Five stacked layers of the TrustedTrucks foundation, from top to bottom: experience, services, events,
              records and commitments.
            </desc>
            {[4, 3, 2, 1, 0].map((i) => (
              <Plate key={i} i={i} />
            ))}
          </svg>
          <figcaption className="mt-2 text-sm text-mut">The permissioned foundation: complexity underneath, continuity above.</figcaption>
        </figure>

        <div data-aos="fade-left" data-aos-delay="200" className="lg:col-span-5">
          <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-violet-ink">Platform architecture</p>
          <h2 id="arch-title" className="h2 mt-4">Four tiers. One acting capacity at a time.</h2>
          <ol className="mt-8">
            {tiers.map((t, i) => (
              <li key={t.code} className="group grid grid-cols-[4.75rem_1fr] gap-4 border-t border-ink/15 py-4 first:border-t-2 first:border-ink">
                <span className="font-display text-3xl font-bold leading-none" style={{ color: fills[Math.min(i + 1, 3)] }}>
                  {t.code}
                </span>
                <span>
                  <span className="block font-bold">
                    {t.name.replace("The ", "").replace(/^./, (c) => c.toUpperCase())}: <span className="font-normal text-ink/75">{t.headline}</span>
                  </span>
                  <span className="mt-1 block text-sm text-ink/60">{t.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 bg-ink p-5 text-sm font-semibold text-paper">{invariant}</p>
          <Link href="/platform" className="mt-6 inline-flex items-center gap-2 font-bold text-violet-ink hover:underline">
            Explore command centres and tiers <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
