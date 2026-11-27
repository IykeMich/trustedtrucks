import { Truck } from "lucide-react";
import { Marquee } from "@/components/ui/Marquee";
import { getI18n } from "@/i18n/server";

// Violet transition strip: the five parts of one connected record, on the move.
export async function RecordStrip() {
  const { t } = await getI18n();
  return (
    <div className="on-dark bg-violet py-5 text-paper" aria-label={t.recordStrip.label}>
      <Marquee speed="32s">
        {t.recordStrip.items.map((o) => (
          <span key={o} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap font-display text-[clamp(1.6rem,1.2rem+1.5vw,2.6rem)] font-bold uppercase">
            {o}
            <Truck size={30} className="text-amber" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
