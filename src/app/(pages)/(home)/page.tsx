"use client";

import { useRef } from "react";
import { useHomeAnimations } from "@/hooks/useHomeAmimations";
import ExpertiseSection from "@/components/sections/expertise";
import HeroSection from "@/components/sections/hero";
import ProjectsSection from "@/components/sections/projects";
import CaseSection from "@/components/sections/case";
import CaseDetailSection from "@/components/sections/case-detail";
import DissolveSection from "@/components/sections/dissolve";
import FaqSection from "@/components/sections/faq";
import AboutSection from "@/components/sections/about";

const HomePage = () => {
  const sequenceRef = useRef<HTMLDivElement>(null);

  useHomeAnimations(sequenceRef);

  return (
    <main>
      <div ref={sequenceRef} id="home-sequence">
        <HeroSection />
        <ExpertiseSection />
        <ProjectsSection />
        <CaseSection />
        <CaseDetailSection />
        <DissolveSection />
        <AboutSection />
        <FaqSection />
      </div>
    </main>
  );
};

export default HomePage;
