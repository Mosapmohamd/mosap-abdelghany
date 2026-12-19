import CaseStudyClient from "@/components/case-study/CaseStudyClient";
import { SOLA_POS } from "@/lib/case-studies/sola-pos";
import { buildCaseStudyMetadata } from "@/lib/case-studies/metadata";

export const metadata = buildCaseStudyMetadata(SOLA_POS.meta);

export default function SolaPosCaseStudyPage() {
  return <CaseStudyClient study={SOLA_POS} />;
}
