import FAQAccordion, { type FAQItem } from "./FAQAccordion";

const faqs: FAQItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "I offer frontend development, responsive web design, UI/UX design, website redesign and full-stack development for websites and web applications.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "I build primarily with Next.js, React, TypeScript and Tailwind CSS, and use Sanity CMS for structured content. I also work with JavaScript, HTML5, CSS3, Framer Motion and GSAP for animation and interaction.",
  },
  {
    question: "Can you build responsive and accessible websites?",
    answer:
      "Yes. I build responsive websites that provide a consistent, accessible experience across desktops, tablets and mobile devices, with semantic markup, keyboard-friendly controls and clear content structure.",
  },
  {
    question: "Do you work with existing websites or projects?",
    answer:
      "Yes. I can improve an existing website's design, performance, accessibility, SEO metadata and overall user experience, or extend an existing React and Next.js codebase.",
  },
  {
    question: "Can you turn designs into code?",
    answer:
      "Yes. I can turn Figma or other design files into pixel-accurate, responsive React and Next.js components with reusable styles and accessible markup.",
  },
  {
    question: "How does your development process work?",
    answer:
      "I start by clarifying requirements and scope, then plan the page structure and content model, implement the design and features, test across screen sizes and hand over the finished code with notes.",
  },
  {
    question: "How do you price projects?",
    answer:
      "Pricing depends on the scope, number of pages or features, and whether design or CMS work is included. After a short project brief I can suggest a clear scope and quote; no fixed rates are published on this page.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on scope and feedback speed. A focused landing page takes less time than a multi-page site with CMS integration, so I share a milestone plan with each quote instead of promising generic deadlines.",
  },
  {
    question: "Do you work remotely with clients outside India?",
    answer:
      "Yes. I am based in Dehradun, India, and work remotely with clients in other cities and time zones using email, messaging and scheduled calls.",
  },
  {
    question: "How can I start a project with you?",
    answer:
      "Send a short brief through the contact section with your goals, required pages or features, and preferred timeline. You can also email vijaysinghnegi672@gmail.com directly.",
  },
];

export default function FAQSection() {
  return (
    <section aria-labelledby="faq-heading" className="text-foreground">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-24">
        {/* Section Heading */}
        <div>
          <h2 id="faq-heading" className="heading-2 max-w-[650px]">
            Frequently asked questions
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            Straight answers about my services, process, pricing and how to
            start a project.
          </p>
        </div>

        {/* FAQ Accordion */}
        <FAQAccordion items={faqs} />
      </div>
    </section>
  );
}
