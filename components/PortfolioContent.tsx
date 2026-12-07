import HeroSection from "./sections/hero/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/projects/ProjectsSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import Footer from "./sections/Footer";
import PortfolioNavigation from "./PortfolioNavigation";

function PortfolioContent() {
  return (
    <>
      <main id="top" className="relative z-10">
        {/* hero section  */}
        <section className="relative z-10 bg-background">
          <HeroSection />
        </section>
        {/* about me section  */}
        <section id="about" className="relative z-20  bg-background">
          <AboutSection />
        </section>
        {/* skills section  */}
        <section id="skills" className="relative z-30  bg-background">
          <SkillsSection />
        </section>
        {/* projects sections  */}
        <section id="projects" className="relative z-40  bg-background">
          <ProjectsSection />
        </section>
        {/* client review section  */}
        <section id="testimonials" className="relative z-50  bg-background">
          <TestimonialsSection />
        </section>
        {/* contact section  */}
        <section id="contact" className="">
          <Footer />
        </section>
      </main>

      <PortfolioNavigation />
    </>
  );
}

export default PortfolioContent;
