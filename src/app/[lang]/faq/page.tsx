import { PageHeader } from "@/components/layout/PageHeader";
import { FaqList } from "@/components/sections/FaqList";
import { links } from "@/content/site";
import { AosInit } from "@/components/ui/AosInit";
import { rich } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

export async function generateMetadata() {
  const { t, alternates } = await getI18n();
  return { ...t.faqPage.meta, alternates: alternates("/faq") };
}

// No FAQPage structured data: Google limits FAQ rich results to authoritative government and health sites.
export default async function FaqPage() {
  const { t: d } = await getI18n();
  const t = d.faqPage;
  const { basics, network, command } = d.faq;
  const groups = [
    { title: t.groups.basics, items: basics, start: 1 },
    { title: t.groups.network, items: network, start: 1 + basics.length },
    { title: t.groups.command, items: command, start: 1 + basics.length + network.length },
  ];
  return (
    <>
      <PageHeader
        path="/faq"
        crumb={t.crumb}
        eyebrow={t.eyebrow}
        title={t.title}
        intro={rich(t.intro, {
          email: (
            <a href={`mailto:${links.supportEmail}`} data-track="contact_click" data-track-location="faq" className="underline underline-offset-4">
              {links.supportEmail}
            </a>
          ),
        })}
      />
      <div className="bg-paper pb-24 md:pb-32">
        {groups.map((g) => {
          const s = g.start;
          return (
            <section key={g.title} aria-labelledby={`faq-${s}`} className="wrap grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12">
              <h2 id={`faq-${s}`} className="h3 lg:col-span-3 lg:pt-5">
                {g.title}
              </h2>
              <div className="lg:col-span-9">
                <FaqList items={g.items} start={s} />
              </div>
            </section>
          );
        })}
      </div>
      <AosInit />
    </>
  );
}
