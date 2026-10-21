import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import StickyFooter from "./sections/StickyFooter";

function PortfolioContent() {
  return (
    <>
      <main id="top" className="relative z-10">
        {/* Layer 1: Hero */}
        <div className="sticky top-0 z-10 h-screen bg-background">
          <HeroSection />
        </div>

        {/* Layer 2: About */}
        <div className="sticky top-0 z-20 -mt-px min-h-screen bg-background">
          <AboutSection />
        </div>

        {/* Layer 3: Skills */}
        <div className="relative z-30 -mt-px min-h-screen bg-background">
          <SkillsSection />
        </div>

        {/* Layer 4: Projects */}
        <div
          id="projects"
          className="sticky top-0 z-40 -mt-px min-h-screen bg-background"
        >
          <ProjectsSection />
        </div>
      </main>

      {/* Reveals beneath the portfolio content */}
      <StickyFooter />
    </>
  );
}

export default PortfolioContent;
