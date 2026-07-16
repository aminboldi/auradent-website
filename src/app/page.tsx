import { HeroSection } from "@/components/sections/hero-section";
import { CategoryShiftSection } from "@/components/sections/category-shift-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { TriggerWorkflowsSection } from "@/components/sections/trigger-workflows-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { ConceptualReviewMockup } from "@/components/mockups/conceptual-review-mockup";
import { TrustSection } from "@/components/sections/trust-section";
import { PilotSection } from "@/components/sections/pilot-section";
import { DifferentiationSection } from "@/components/sections/differentiation-section";
import { EvidenceSection } from "@/components/sections/evidence-section";
import { DesignPartnerCriteria } from "@/components/sections/design-partner-criteria";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoryShiftSection />
      <ProblemSection />
      <TriggerWorkflowsSection />
      <SolutionSection />
      <ConceptualReviewMockup />
      <TrustSection />
      <PilotSection />
      <DifferentiationSection />
      <EvidenceSection />
      <DesignPartnerCriteria />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
