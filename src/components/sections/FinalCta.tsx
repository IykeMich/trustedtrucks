import { ArrowUpRight } from "lucide-react";
import { Photo, Credit } from "@/components/media/Photo";
import { photos } from "@/content/media";
import { links } from "@/content/site";

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="on-dark relative isolate overflow-hidden bg-night text-paper">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-night/85 to-transparent" />
        <Photo photo={photos.brenner} fill sizes="100vw" position="62% 60%" />
        {/* Dark behind the headline on the left, opening up so the viaduct and trucks stay visible. */}
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(17,14,24,0.9)_0%,rgba(17,14,24,0.62)_40%,rgba(30,22,48,0.12)_72%,rgba(17,14,24,0.05)_100%)]" />
      </div>
      <div className="wrap flex min-h-[92svh] flex-col pb-8 pt-28 md:pt-36">
        <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">The road ahead</p>
        <h2 id="final-title" data-aos="fade-up" className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,1.2rem+4vw,5.4rem)]">
          The next chapter of European freight is connected.
        </h2>
        <div data-aos="fade-up" data-aos-delay="200" className="mt-10 flex flex-wrap items-center gap-3">
          <a href={links.join} target="_blank" rel="noopener noreferrer" data-track="join_network_click" data-track-location="final" className="btn btn-amber">
            Join the TrustedTrucks network <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a href={links.signIn} target="_blank" rel="noopener noreferrer" className="btn btn-line text-paper">
            Already connected? Sign in
          </a>
        </div>
        <div className="mt-auto flex flex-col gap-4 pt-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem]">
            <a href={links.simulators} target="_blank" rel="noopener noreferrer" data-track="simulator_click" data-track-location="final" className="link-arrow">
              Try the simulators first <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={links.android} target="_blank" rel="noopener noreferrer" data-track="app_download_click" data-track-location="final" className="link-arrow">
              TrustedTrucks for Android <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <Credit photo={photos.brenner} className="text-paper/60 sm:max-w-xs sm:text-right" />
        </div>
      </div>
    </section>
  );
}
