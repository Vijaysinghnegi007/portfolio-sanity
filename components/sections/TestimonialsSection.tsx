import { TestimonialsSlider } from "@/components/ui/TestimonialsSlider";
import type { Testimonial } from "@/components/ui/TestimonialsSlider";

import { sanityFetch } from "@/sanity/lib/live";
import { TESTIMONIALS_QUERY } from "@/sanity/lib/queries";

async function TestimonialsSection() {
  const { data } = await sanityFetch({
    query: TESTIMONIALS_QUERY,
  });

  const testimonials = (data ?? []) as Testimonial[];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="dark relative isolate overflow-hidden border-y border-white/[0.08] bg-background text-foreground"
    >
      {/* Vertical grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:160px_100%]"
      />

      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        {/* Section heading */}
        <div className="mb-10">
          <span className="mb-3 block font-mono text-[9px] tracking-[0.16em] text-muted-foreground">
            // TESTIMONIALS
          </span>

          <h2
            id="testimonials-heading"
            className="max-w-xl text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.12] tracking-[-0.045em] text-foreground"
          >
            What our customers say
            <br className="hidden sm:block" />
            about collaborating with us
          </h2>
        </div>

        {/* Testimonials slider */}
        <TestimonialsSlider testimonials={testimonials} />
      </div>
    </section>
  );
}

export default TestimonialsSection;
