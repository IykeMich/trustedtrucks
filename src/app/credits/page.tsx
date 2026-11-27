import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { photos } from "@/content/media";
import { AosInit } from "@/components/ui/AosInit";

export const metadata: Metadata = {
  title: "Media credits",
  description: "Sources, authors and licences for every photograph and dataset used in this redesign concept.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <PageHeader
        path="/credits"
        crumb="Media credits"
        eyebrow="Asset register"
        title="Where every image comes from."
        intro="Wikimedia Commons photographs are used under Creative Commons licences. HelioTrax images are AI-generated media from heliotrax.com, used for this demo only; reuse permission is not confirmed. Maps and diagrams are original."
      />
      <section aria-label="Photographs" className="bg-paper pb-24 md:pb-32">
        <div className="wrap">
          <ul className="border-t-2 border-ink">
            {Object.values(photos).map((p) => (
              <li key={p.source} className="grid gap-5 border-b border-ink/15 py-7 sm:grid-cols-[10rem_1fr] md:grid-cols-[12rem_1fr_14rem]">
                <Image src={p.src} alt="" sizes="12rem" className="aspect-[4/3] h-auto w-full object-cover" placeholder="blur" />
                <div>
                  <p className="font-semibold">{p.caption}</p>
                  <p className="mt-1 text-sm text-ink/70">
                    {p.author} ·{" "}
                    <a href={p.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
                      {p.licence}
                    </a>{" "}
                    ·{" "}
                    <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      Original source
                    </a>
                  </p>
                </div>
                <p className="eyebrow text-mut sm:col-start-2 md:col-start-3">{p.placement}</p>
              </li>
            ))}
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">Map data</p>
              <p className="text-sm text-ink/80">
                Coastlines and borders from{" "}
                <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  Natural Earth
                </a>{" "}
                (public domain), 1:50m, via the world-atlas package. Corridors, markers and diagrams are original and
                illustrative.
              </p>
            </li>
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">Video</p>
              <p className="text-sm text-ink/80">
                “Motorway A40 – on bridge above the traffic” by Kathinka Engels,{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Motorway_A40_-_on_bridge_above_the_traffic.webm" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  Wikimedia Commons
                </a>
                ,{" "}
                <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
                  CC BY 3.0
                </a>
                . Downloaded with its 480p and 360p transcodes; shown with a colour overlay.
              </p>
            </li>
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">People</p>
              <p className="text-sm text-ink/80">
                Testimonial portraits and the team photo are AI-generated images of people who do not exist (Figma AI, 27 Nov
                2026). People, companies, partners and quotes on this demo are fictional.
              </p>
            </li>
            <li className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-[12rem_1fr]">
              <p className="eyebrow pt-1 text-mut">Brand</p>
              <p className="text-sm text-ink/80">
                The TrustedTrucks name, mark and colour values are those of the official website and belong to their owner.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <AosInit />
    </>
  );
}
