import Image from "next/image";
import { FileText, ShieldCheck, Archive, Landmark, Lock, Ban, Gavel, Download } from "lucide-react";
import { principles } from "@/content/reference";
import { photos } from "@/content/media";

const evidence = [
  { icon: FileText, name: "Working record", body: "Drafts and submissions can evolve." },
  { icon: ShieldCheck, name: "Authorised promotion", body: "Admissibility and scope are evaluated." },
  { icon: Archive, name: "Retained evidence", body: "History and cryptographic commitments are preserved." },
];
const pIcons = [Landmark, Lock, Ban, Gavel, Download];

export function Trust() {
  return (
    <section aria-labelledby="trust-title" className="on-dark relative isolate overflow-hidden text-paper">
      <Image src={photos.stacks.src} alt="" fill sizes="100vw" placeholder="blur" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgba(17,14,24,0.96)_0%,rgba(30,22,48,0.9)_50%,rgba(90,58,166,0.7)_100%)]" />

      <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12">
        <div data-aos="fade-right" className="lg:col-span-6">
          <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">Trust and transparency</p>
          <h2 id="trust-title" className="h2 mt-5">
            Trust isn’t a promise. <span className="text-amber">It’s a shared record.</span>
          </h2>
          <p className="lead mt-6 max-w-xl text-paper/80">
            Your data is shared by contract and purpose, not by default, and you can export all of it and take your record
            with you. A signal is an observation; acceptance is a decision. ‘Delivered’ never quietly decides everything.
          </p>
        </div>

        <div data-aos="fade-left" data-aos-delay="200" className="bg-paper p-8 text-ink shadow-2xl lg:col-span-5 lg:col-start-8">
          <p className="font-display text-2xl font-semibold">How a document becomes evidence</p>
          <ol className="mt-6 space-y-1">
            {evidence.map((e, i) => (
              <li key={e.name} className="relative flex gap-5 pb-6 last:pb-0">
                {i < evidence.length - 1 && <span className="absolute left-7 top-14 h-[calc(100%-3.5rem)] w-0.5 bg-lav" aria-hidden="true" />}
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${i === evidence.length - 1 ? "bg-amber text-ink" : "bg-violet/10 text-violet-ink"}`}>
                  <e.icon size={24} aria-hidden="true" />
                </span>
                <span className="pt-2">
                  <span className="block text-lg font-bold">{e.name}</span>
                  <span className="text-ink/65">{e.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-paper/20 pt-10 lg:col-span-12">
          <p className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-amber">Five principles</p>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map((p, i) => {
              const Icon = pIcons[i];
              return (
                <li key={p.name} data-aos="fade-up" data-aos-delay={i * 100} className="flex gap-3">
                  <Icon size={22} className="mt-1 shrink-0 text-lav" aria-hidden="true" />
                  <span>
                    <span className="block font-display text-xl font-semibold uppercase tracking-wide">{p.name}</span>
                    <span className="text-sm text-paper/70">{p.line}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
