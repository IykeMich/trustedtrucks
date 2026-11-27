import Link from "next/link";
import { AosInit } from "@/components/ui/AosInit";

export default function NotFound() {
  return (
    <section className="bg-paper pb-32 pt-44">
      <div className="wrap">
        <p className="eyebrow text-violet-ink">404 · No record</p>
        <h1 className="display mt-5 text-[clamp(2.5rem,1.2rem+4.6vw,5.75rem)]">This road doesn’t go anywhere.</h1>
        <Link href="/" className="btn btn-ink mt-10">
          Back to the homepage
        </Link>
      </div>
      <AosInit />
    </section>
  );
}
