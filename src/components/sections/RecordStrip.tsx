import { Truck } from "lucide-react";
import { Marquee } from "@/components/ui/Marquee";
import { recordObjects } from "@/content/home";

// Violet transition strip: the five parts of one connected record, on the move.
export function RecordStrip() {
  return (
    <div className="on-dark bg-violet py-5 text-paper" aria-label="One record: request, agreement, journey, proof of delivery, invoice">
      <Marquee speed="32s">
        {recordObjects.map((o) => (
          <span key={o} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap font-display text-[clamp(1.6rem,1.2rem+1.5vw,2.6rem)] font-bold uppercase">
            {o}
            <Truck size={30} className="text-amber" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
