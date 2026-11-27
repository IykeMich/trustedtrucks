import Image from "next/image";
import type { Photo } from "@/content/media";
import { rich } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

function Chip({ photo, pos }: { photo: Photo; pos?: string }) {
  return (
    <span className="relative mx-1 inline-block h-[0.8em] w-[1.7em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline">
      <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" style={pos ? { objectPosition: pos } : undefined} />
    </span>
  );
}

// Editorial opening: one sentence, image chips set into the type, verified figures as footnotes.
export async function IntroStatement() {
  const { t: d, photos } = await getI18n();
  const t = d.intro;
  return (
    <section aria-labelledby="intro-title" className="bg-paper pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="wrap">
        <h2 id="intro-title" data-aos="blur" className="mx-auto max-w-[22ch] text-center font-display text-[clamp(2.1rem,1.2rem+3.4vw,4.6rem)] font-semibold leading-[1.08]">
          {rich(
            t.title,
            {
              c1: <Chip photo={photos.rotterdamSunset} />,
              c2: <Chip photo={photos.hxHub} pos="70% 50%" />,
              c3: <Chip photo={photos.hxWarehouse} pos="65% 50%" />,
            },
            (x) => <span className="text-violet-ink">{x}</span>,
          )}
        </h2>
        <dl className="mx-auto mt-16 grid max-w-5xl grid-cols-2 border-y border-ink/15 md:grid-cols-4">
          {t.facts.map((f, i) => (
            <div key={f.label} data-aos="fade-up" data-aos-delay={i * 100} className={`flex flex-col-reverse px-4 py-7 text-center ${i % 2 ? "border-l border-ink/15" : ""} ${i === 2 ? "md:border-l" : ""} ${i > 1 ? "border-t border-ink/15 md:border-t-0" : ""}`}>
              <dt className="mt-2 text-sm font-semibold text-ink/70">{f.label}</dt>
              <dd className="font-display text-5xl font-bold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-center text-xs text-mut">{t.note}</p>
      </div>
    </section>
  );
}
