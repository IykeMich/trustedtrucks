import { Plus } from "lucide-react";
type Faq = { q: string; a: string };

// Native <details>: keyboard-operable and screen-reader friendly with zero JavaScript.
export function FaqList({ items, start = 1 }: { items: Faq[]; start?: number }) {
  return (
    <div className="border-t border-ink/15 break-words">
      {items.map((f, i) => (
        <details key={f.q} className="group border-b border-ink/15">
          <summary className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-6">
            <span className="font-mono text-xs text-mut">{String(start + i).padStart(2, "0")}</span>
            <span className="text-[1.15rem] font-semibold leading-snug tracking-[-0.015em] md:text-[1.3rem]">{f.q}</span>
            <Plus className="chev self-center text-violet-ink" size={20} aria-hidden="true" />
          </summary>
          <p className="max-w-3xl pb-7 pl-[3.25rem] pr-8 text-[1rem] leading-relaxed text-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
