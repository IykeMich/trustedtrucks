import Link from "next/link";
import { AosInit } from "@/components/ui/AosInit";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { t, href } = await getI18n();
  return (
    <section className="bg-paper pb-32 pt-44">
      <div className="wrap">
        <p className="eyebrow text-violet-ink">{t.notFound.eyebrow}</p>
        <h1 className="display mt-5 text-[clamp(2.5rem,1.2rem+4.6vw,5.75rem)]">{t.notFound.title}</h1>
        <Link href={href("/")} className="btn btn-ink mt-10">
          {t.notFound.back}
        </Link>
      </div>
      <AosInit />
    </section>
  );
}
