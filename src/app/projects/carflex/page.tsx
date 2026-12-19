import CaseStudyClient from "@/components/case-study/CaseStudyClient";
import { CARFLEX } from "@/lib/case-studies/carflex";
import { buildCaseStudyMetadata } from "@/lib/case-studies/metadata";

export const metadata = buildCaseStudyMetadata(CARFLEX.meta);

export default function CarFlexCaseStudyPage() {
  return <CaseStudyClient study={CARFLEX} />;
}
