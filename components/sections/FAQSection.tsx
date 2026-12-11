"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const FAQ_ITEMS = [
  {
    question: "What kind of websites do you build?",
    answer:
      "I focus on modern, responsive websites and frontend experiences with clean interfaces, thoughtful interactions, and maintainable code. My goal is to make websites feel polished while keeping them practical and easy to use.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "My current stack includes Next.js, React, TypeScript, Tailwind CSS, and Sanity CMS. I choose technologies based on the needs of the project and avoid adding unnecessary complexity.",
  },
  {
    question: "Can you build a website with a CMS?",
    answer:
      "Yes. I work with Sanity CMS to create websites where content such as projects, images, and text can be managed through Sanity Studio without manually editing the frontend code.",
  },
  {
    question: "Will my website work on mobile and tablet?",
    answer:
      "Responsive design is part of the development process. I account for different screen sizes, readable typography, usable navigation, and accessible interactions so the experience works across devices.",
  },
  {
    question: "Can you improve an existing website?",
    answer:
      "Yes. I can help refine an existing website's interface, responsiveness, component structure, and frontend experience. The first step is understanding the current implementation and the improvements you need.",
  },
  {
    question: "How can we start working together?",
    answer:
      "Send me a message through the contact section with a short description of your project, goals, timeline, and any design references. I'll review the details and get back to you about the next steps.",
  },
];

function FAQSection() {
  const sectionId = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;

  // Ek time par sirf ek answer open rahega.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.35,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section
      id="faq"
      aria-labelledby={`${sectionId}-heading`}
      className="relative isolate overflow-hidden bg-background py-24 text-foreground sm:py-32 lg:py-36"
    >
      {/* Subtle blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--projects-accent) 13%, transparent), transparent 68%)",
        }}
      />

      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-16">
        {/* Section heading */}
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id={`${sectionId}-heading`}
            className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl"
          >
            Frequently Asked{" "}
            <span className="text-[var(--projects-accent)]">Questions.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            A few answers about my work, technologies, and how we can build
            something together.
          </p>
        </header>

        {/* Accordion */}
        <div className="mx-auto mt-12 max-w-4xl sm:mt-16">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            const triggerId = `${sectionId}-trigger-${index}`;
            const panelId = `${sectionId}-panel-${index}`;

            return (
              <div
                key={item.question}
                className="relative border-b border-border/70"
              >
                {/* Animated active border */}
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-transparent via-[var(--projects-accent)] to-transparent"
                  initial={false}
                  animate={{
                    scaleX: isOpen ? 1 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={transition}
                />

                {/* Question button */}
                <motion.button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.2,
                  }}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--projects-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:py-7"
                >
                  <span
                    className={`text-base font-medium tracking-tight transition-colors duration-200 sm:text-lg md:text-xl ${
                      isOpen
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {item.question}
                  </span>

                  {/* Animated chevron */}
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      color: isOpen ? "var(--projects-accent)" : "currentColor",
                    }}
                    transition={transition}
                    className="flex size-8 shrink-0 items-center justify-center text-muted-foreground"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="size-5">
                      <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.span>
                </motion.button>

                {/* Animated answer */}
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={transition}
                  className="overflow-hidden"
                >
                  <div className="max-w-3xl pb-7 pr-10 sm:pb-8">
                    <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
