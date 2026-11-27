import { Marquee } from "@/components/ui/Marquee";
import { partners } from "@/content/demo";
import { getI18n } from "@/i18n/server";

const glyphs = ["M4 20 12 4l8 16H4Z", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z", "M4 4h16v16H4z", "M12 3 21 12 12 21 3 12Z", "M3 12h18M12 3v18"];

// One full-width row of fictional partner wordmarks (demo), scrolling infinitely; pauses on hover.
export async function PartnerGrid() {
  const { t } = await getI18n();
  return (
    <section aria-labelledby="partners-title" className="bg-paper-2 py-14">
      <div data-aos="fade-up" className="wrap mb-8 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <h2 id="partners-title" className="font-display text-2xl font-semibold">{t.partners.title}</h2>
        <p className="text-xs text-mut">{t.partners.demo}</p>
      </div>
      <div data-aos="fade" className="border-y border-ink/10">
        <Marquee speed="38s">
          {partners.map((p, i) => (
            <span key={p} className="flex h-24 items-center gap-3 whitespace-nowrap border-r border-ink/10 px-10 text-ink/45 transition-colors hover:text-violet-ink md:px-14">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill={i % 2 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d={glyphs[i % glyphs.length]} />
              </svg>
              <span className="font-display text-xl font-bold uppercase tracking-wide">{p}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
