import dynamic from "next/dynamic";

// import HeroSection from "./sections/hero/HeroSection";
import PortfolioNavigation from "./PortfolioNavigation";
// Reusable loading placeholder
function SectionSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-h-100 w-full animate-pulse bg-background"
    />
  );
}

// Lazy-loaded sections
const HeroSection = dynamic(() => import("./sections/hero/HeroSection"), {
  loading: () => <SectionSkeleton />,
});
const AboutSection = dynamic(() => import("./sections/AboutSection"), {
  loading: () => <SectionSkeleton />,
});

const SkillsSection = dynamic(() => import("./sections/SkillsSection"), {
  loading: () => <SectionSkeleton />,
});

const ProcessSection = dynamic(
  () => import("./sections/process/ProcessSection"),
  {
    loading: () => <SectionSkeleton />,
  },
);

const ProjectsSection = dynamic(
  () => import("./sections/projects/ProjectsSection"),
  { loading: () => <SectionSkeleton /> },
);

const TestimonialsSection = dynamic(
  () => import("./sections/TestimonialsSection"),
  { loading: () => <SectionSkeleton /> },
);
const FAQSection = dynamic(() => import("./sections/FAQSection"), {
  loading: () => <SectionSkeleton />,
});

const Footer = dynamic(() => import("./sections/Footer"), {
  loading: () => <SectionSkeleton />,
});

function PortfolioContent() {
  return (
    <>
      <main id="top" className="relative z-10">
        {/* Hero section */}
        <section className="relative z-10 bg-background">
          <HeroSection />
        </section>

        {/* About section */}
        <section id="about" className="relative z-20 bg-background">
          <AboutSection />
        </section>

        {/* Skills section */}
        <section id="skills" className="relative z-30 bg-background">
          <SkillsSection />
        </section>
        {/* Process section */}
        <section id="process" className="relative z-30 bg-background">
          <ProcessSection />
        </section>

        {/* Projects section */}
        <section id="projects" className="relative z-40 bg-background">
          <ProjectsSection />
        </section>

        {/* Testimonials section */}
        <section id="testimonials" className="relative z-50 bg-background">
          <TestimonialsSection />
        </section>
        <section id="faq" className="relative z-50 bg-background">
          <FAQSection />
        </section>

        {/* Contact section */}
        <section id="contact">
          <Footer />
        </section>
      </main>

      <PortfolioNavigation />
    </>
  );
}

export default PortfolioContent;
