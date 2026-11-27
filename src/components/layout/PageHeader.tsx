import Link from "next/link";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { getI18n } from "@/i18n/server";

export async function PageHeader({
  path,
  crumb,
  eyebrow,
  title,
  intro,
  children,
}: {
  path: string;
  crumb: string;
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  const { t, href } = await getI18n();
  return (
    <header className="bg-paper pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="wrap">
        <nav aria-label={t.common.breadcrumb}>
          <ol className="eyebrow flex gap-2 text-mut">
            <li>
              <Link href={href("/")} className="hover:text-ink">
                {t.common.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-violet-ink">{eyebrow}</p>
            <h1 data-aos="fade-up" className="display mt-5 text-[clamp(2.5rem,1.2rem+4.6vw,5.75rem)]">{title}</h1>
          </div>
          <div data-aos="fade-up" data-aos-delay="150" className="lead self-end text-ink/75 lg:col-span-4">{intro}</div>
        </div>
        {children}
      </div>
      <JsonLd data={breadcrumbLd([{ name: t.common.home, path: href("/") }, { name: crumb, path: href(path) }])} />
    </header>
  );
}
