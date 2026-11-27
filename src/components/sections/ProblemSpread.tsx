import Image from "next/image";
import { Credit } from "@/components/media/Photo";
import { photos } from "@/content/media";

const week = [
  ["Tue", "09:12", "The rate is agreed on a phone call. The terms live in one person’s inbox."],
  ["Wed", "14:05", "The load is delivered. The signed CMR is a photo on the driver’s phone."],
  ["Thu", "16:40", "Accounts can’t invoice until the paperwork arrives. Nobody is sure who has it."],
  ["Fri", "18:30", "The truck drives home empty. A load two exits away needed exactly that trailer."],
] as const;

// Magazine spread: photo bleeds off the left edge (≈60%), headline panel overlaps it, the week runs as a log.
export function ProblemSpread() {
  return (
    <section aria-labelledby="problem-title" className="relative bg-paper-2 py-24 md:py-32">
      <div className="grid lg:grid-cols-12">
        <figure className="relative lg:col-span-7">
          <div data-aos="mask" className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[640px]">
            <Image src={photos.borderQueue.src} alt={photos.borderQueue.alt} fill sizes="(min-width:1024px) 60vw, 100vw" placeholder="blur" className="object-cover" style={{ objectPosition: "40% 50%" }} />
          </div>
          <figcaption className="wrap mt-3 text-mut lg:absolute lg:-bottom-8 lg:left-0 lg:mt-0">
            <Credit photo={photos.borderQueue} />
          </figcaption>
        </figure>

        <div className="wrap relative lg:col-span-5 lg:px-0">
          <div data-aos="fade-left" data-aos-delay="250" className="relative mt-6 bg-ink p-8 text-paper on-dark sm:p-10 lg:-ml-32 lg:mt-16 lg:mr-[var(--gutter)] lg:p-12">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">The industry today</p>
            <h2 id="problem-title" className="h2 mt-4">One shipment. Five systems. Nobody holding the whole picture.</h2>
            <p className="mt-5 text-paper/75">
              A load from Rotterdam to Berlin passes through a shipper, a forwarder, a carrier, a driver, a consignee and
              someone’s accounts team. Each keeps their own version. None of them is wrong, and none is complete.
            </p>
          </div>

          <ol className="mt-12 lg:mr-[var(--gutter)] lg:pl-4">
            {week.map(([day, time, text], i) => (
              <li key={day} data-aos="fade-up" data-aos-delay={i * 100} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-ink/15 py-5">
                <span>
                  <span className="block font-display text-3xl font-bold leading-none">{day}</span>
                  <span className="text-xs font-semibold text-violet-ink">{time}</span>
                </span>
                <span className="text-[1.02rem] leading-snug">{text}</span>
              </li>
            ))}
          </ol>
          <blockquote data-aos="fade-right" className="mt-6 border-l-4 border-amber pl-5 font-display text-2xl font-semibold leading-tight lg:mr-[var(--gutter)] lg:ml-4">
            They deliver the freight, but are price-takers. They generate the data, but the platform keeps it.
          </blockquote>
        </div>
      </div>
    </section>
  );
}
