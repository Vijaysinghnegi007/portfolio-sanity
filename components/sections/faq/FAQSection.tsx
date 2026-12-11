import FAQAccordion, { type FAQItem } from "./FAQAccordion";

const faqs: FAQItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "I specialize in frontend development, responsive web design, and building modern digital experiences using React, Next.js, and TypeScript.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "I primarily work with React, Next.js, TypeScript, Tailwind CSS, and Sanity CMS.",
  },
  {
    question: "Can you build responsive websites?",
    answer:
      "Yes. I build responsive websites that provide a consistent and accessible experience across desktops, tablets, and mobile devices.",
  },
  {
    question: "Do you work with existing projects?",
    answer:
      "Yes. I can work with existing websites to improve their design, performance, accessibility, and overall user experience.",
  },
  {
    question: "How does your development process work?",
    answer:
      "My process includes understanding project requirements, planning the structure, designing the experience, development, testing, and final delivery.",
  },
  {
    question: "How can I start a project with you?",
    answer:
      "You can reach out through the contact section of my portfolio to discuss your project requirements and ideas.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="bg-background text-foreground">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-24">
        {/* Section Heading */}
        <div>
          <h2 className="max-w-[650px] text-[clamp(3rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <FAQAccordion items={faqs} />
      </div>
    </section>
  );
}
