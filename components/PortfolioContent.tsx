import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import Footer from "./sections/Footer";
import PortfolioNavigation from "./PortfolioNavigation";

function PortfolioContent() {
  return (
    <>
      <main id="top" className="relative z-10">
        <section className="relative z-10 bg-background">
          <HeroSection />
        </section>

        <section id="about" className="relative z-20  bg-background">
          <AboutSection />
        </section>

        <section id="skills" className="relative z-30  bg-background">
          <SkillsSection />
        </section>

        <section id="projects" className="relative z-40  bg-background">
          <ProjectsSection />
        </section>
        <section id="testimonials" className="relative z-50  bg-background">
          <TestimonialsSection />
        </section>
      </main>

      <section id="contact" className="">
        <Footer />
      </section>

      <PortfolioNavigation />
    </>
  );
}

export default PortfolioContent;
