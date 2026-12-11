"use client";

import { useState } from "react";

export type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  function handleToggle(index: number) {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <div>
      {items.map((faq, index) => {
        const isOpen = activeIndex === index;

        return (
          <div key={faq.question} className="border-b border-border">
            <button
              type="button"
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              className="group flex w-full items-center gap-5 py-6 text-left"
            >
              {/* Animated Plus / Minus Icon */}
              <span
                className="relative flex size-6 shrink-0 items-center justify-center text-sky-500"
                aria-hidden="true"
              >
                {/* Horizontal line */}
                <span className="absolute h-[2px] w-5 rounded-full bg-current" />

                {/* Vertical line */}
                <span
                  className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-in-out ${
                    isOpen ? "rotate-0" : "rotate-90"
                  }`}
                />
              </span>

              {/* Question */}
              <span className="text-lg font-medium tracking-tight transition-colors duration-300 group-hover:text-sky-500 sm:text-xl">
                {faq.question}
              </span>
            </button>

            {/* Animated Answer */}

            <div
              id={`faq-answer-${index}`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={`transform transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-2 opacity-0"
                  }`}
                >
                  <p className="max-w-150 pb-7 pl-11 pr-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
