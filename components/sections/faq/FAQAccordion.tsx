export type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export default function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <div>
      {items.map((faq, index) => (
        <details
          key={faq.question}
          name="faq-accordion"
          open={index === 0}
          className="group border-b border-border"
        >
          <summary className="flex cursor-pointer list-none items-center gap-5 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
            {/* Animated Plus / Minus Icon */}
            <span
              className="relative flex size-6 shrink-0 items-center justify-center text-brand"
              aria-hidden="true"
            >
              {/* Horizontal line */}
              <span className="absolute h-[2px] w-5 rounded-full bg-current" />

              {/* Vertical line */}
              <span className="absolute h-[2px] w-5 rotate-90 rounded-full bg-current transition-transform duration-300 ease-in-out group-open:rotate-0" />
            </span>

            {/* Question */}
            <h3 className="m-0 text-lg font-medium tracking-tight transition-colors duration-300 group-hover:text-brand sm:text-xl">
              {faq.question}
            </h3>
          </summary>

          {/* Answer */}
          <div className="pb-7 pl-11 pr-4">
            <p className="max-w-150 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {faq.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
