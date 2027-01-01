import { Suspense, type ReactNode } from "react";

import PortfolioNavigation from "./layout/PortfolioNavigation";
import PortfolioFooter from "./layout/Footer";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/skills/SkillsSection";
import TestimonialsSection from "./sections/testmonials/TestimonialsSection";
import HeroSection from "./sections/hero/HeroSection";
import ProjectsSection from "./sections/projects/ProjectsSection";
import FAQSection from "./sections/faq/FAQSection";
import { CertificationsSection } from "./sections/certifications/CertificationsSection";
import ContactSection from "./sections/contact/ContactSection";
import { ExperienceSection } from "./sections/experience/ExperienceSection";

type LayerProps = {
  id?: string;
  z: string;
  children: ReactNode;
};

// Stacking wrapper only. Each section component renders its own <section>,
// so this is a div to avoid nested <section> elements.
function Layer({ id, z, children }: LayerProps) {
  return (
    <div id={id} className={`relative ${z}`}>
      {children}
    </div>
  );
}

export default function PortfolioContent() {
  return (
    <>
      <div id="top" className="relative z-10 inset-0">
        <Layer z="z-10">
          <HeroSection />
        </Layer>

        <Layer id="about" z="z-20">
          <AboutSection />
        </Layer>

        <Layer id="skills" z="z-30">
          <SkillsSection />
        </Layer>

        {/* <Layer id="process" z="z-30">
          <ProcessSection />
        </Layer> */}

        <Layer id="projects" z="z-40">
          <ProjectsSection />
        </Layer>

        <Layer id="testimonials" z="z-50">
          {/* Only async section (Sanity). Streams in without blocking the rest. */}
          <Suspense fallback={<div aria-hidden="true" className="min-h-96" />}>
            <TestimonialsSection />
          </Suspense>
        </Layer>

        <Layer id="faq" z="z-50">
          <FAQSection />
        </Layer>

        <Layer id="certifications" z="z-50">
          <CertificationsSection />
        </Layer>
        <Layer id="experience" z="z-50">
          <ExperienceSection />
        </Layer>
        <Layer id="contact" z="z-60">
          <ContactSection />
        </Layer>
      </div>

      <PortfolioFooter />
      <PortfolioNavigation />
    </>
  );
}
