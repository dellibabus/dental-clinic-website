import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { TransformationsSection } from "@/components/sections/TransformationsSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <HeroSection />
      <FeaturesSection />
      <TechnologySection />
      <TransformationsSection />
      <MembershipSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
