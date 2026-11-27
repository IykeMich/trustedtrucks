import Image from "next/image";
import Link from "next/link";
import { Headset, Plus } from "lucide-react";
import { faqBasics } from "@/content/reference";
import { photos } from "@/content/media";
import { links } from "@/content/site";

const picks = [0, 3, 6, 7, 8, 5].map((i) => faqBasics[i]);

export function FaqSplit() {
  return (
    <section aria-labelledby="faq-title" className="bg-paper py-24 md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div data-aos="mask-up" className="relative aspect-[4/5] overflow-hidden">
            <Image src={photos.hxHub.src} alt={photos.hxHub.alt} fill sizes="(min-width:1024px) 38vw, 90vw" placeholder="blur" className="object-cover" style={{ objectPosition: "72% 50%" }} />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 bg-amber p-5 text-ink shadow-xl sm:left-auto sm:right-8 sm:max-w-xs">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-amber">
              <Headset size={26} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold">Still have questions?</span>
              <a href={`mailto:${links.supportEmail}`} data-track="contact_click" data-track-location="faq" className="font-display text-xl font-bold underline-offset-4 hover:underline">
                {links.supportEmail}
              </a>
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div data-aos="fade-up">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-violet-ink">Questions</p>
            <h2 id="faq-title" className="h2 mt-5">The details matter.</h2>
          </div>
          <div className="mt-10 border-t-2 border-ink">
            {picks.map((f, i) => (
              <details key={f.q} className="group border-b border-ink/15 open:bg-white" open={i === 0} data-aos="fade-up" data-aos-delay={i * 100}>
                <summary className="flex items-center justify-between gap-4 px-6 py-5">
                  <span className="text-lg font-bold leading-snug">{f.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors group-open:bg-amber group-open:text-ink">
                    <Plus className="chev" size={18} aria-hidden="true" />
                  </span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
          <Link href="/faq" className="link-arrow mt-8">
            See all 25 questions
          </Link>
        </div>
      </div>
    </section>
  );
}
