import { HeroSlider } from "@/components/sections/HeroSlider";
import { IntroStatement } from "@/components/sections/IntroStatement";
import { ProblemSpread } from "@/components/sections/ProblemSpread";
import { RecordStrip } from "@/components/sections/RecordStrip";
import { NetworkExplorer } from "@/components/sections/NetworkExplorer";
import { AudienceMosaic } from "@/components/sections/AudienceMosaic";
import { FreightWorkflow } from "@/components/sections/FreightWorkflow";
import { Stories } from "@/components/sections/Stories";
import { VideoBand } from "@/components/sections/VideoBand";
import { ScenicWindow } from "@/components/sections/ScenicWindow";
import { PlatformDiagram } from "@/components/sections/PlatformDiagram";
import { Trust } from "@/components/sections/Trust";
import { Team } from "@/components/sections/Team";
import { PartnerGrid } from "@/components/sections/PartnerGrid";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { FinalCta } from "@/components/sections/FinalCta";
import { AosInit } from "@/components/ui/AosInit";
import { getI18n } from "@/i18n/server";

// Each section uses a different composition on purpose (see DESIGN-NOTES.md §3).
export async function generateMetadata() {
  const { alternates } = await getI18n();
  return { alternates: alternates("/") };
}

// Client sections get only the text they render, as props.
export default async function Home() {
  const { t } = await getI18n();
  return (
    <>
      <HeroSlider t={t.hero} photoText={t.photos} sliderText={t.common.slider} />
      <IntroStatement />
      <ProblemSpread />
      <RecordStrip />
      <NetworkExplorer t={t.explorer} names={t.cities} />
      <AudienceMosaic />
      <FreightWorkflow t={t.workflow} photoText={t.photos} photoLabel={t.common.photo} />
      <VideoBand t={t.video} />
      <Stories />
      <ScenicWindow />
      <PlatformDiagram />
      <Trust />
      <Team t={t.team} />
      <PartnerGrid />
      <FaqSplit />
      <FinalCta />
      <AosInit />
    </>
  );
}
