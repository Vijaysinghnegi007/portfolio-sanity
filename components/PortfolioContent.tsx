import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import Footer from "./sections/Footer";
import PortfolioNavigation from "./PortfolioNavigation";

function PortfolioContent() {
  return (
    <>
      <main id="top" className="relative z-10">
        <section className="relative z-10 min-h-screen bg-background">
          <HeroSection />
        </section>

        <section
          id="about"
          className="relative z-20 scroll-mt-20 bg-background"
        >
          <AboutSection />
        </section>

        <section
          id="skills"
          className="relative z-30 scroll-mt-20 bg-background"
        >
          <SkillsSection />
        </section>

        <section
          id="projects"
          className="relative z-40 scroll-mt-20 bg-background"
        >
          <ProjectsSection />
        </section>
      </main>

      <section id="contact" className="scroll-mt-20">
        <Footer />
      </section>

      <PortfolioNavigation />
    </>
  );
}

export default PortfolioContent;
