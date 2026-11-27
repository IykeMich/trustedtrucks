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

// Each section uses a different composition on purpose (see DESIGN-NOTES.md §3).
export default function Home() {
  return (
    <>
      <HeroSlider />
      <IntroStatement />
      <ProblemSpread />
      <RecordStrip />
      <NetworkExplorer />
      <AudienceMosaic />
      <FreightWorkflow />
      <VideoBand />
      <Stories />
      <ScenicWindow />
      <PlatformDiagram />
      <Trust />
      <Team />
      <PartnerGrid />
      <FaqSplit />
      <FinalCta />
      <AosInit />
    </>
  );
}
