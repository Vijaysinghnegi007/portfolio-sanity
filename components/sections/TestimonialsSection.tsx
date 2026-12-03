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
      className="relative isolate overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        {/* Section heading */}
        <div className="mb-10">
          {/* <span className="mb-4 block font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            // TESTIMONIALS
          </span> */}

          <h2
            id="testimonials-heading"
            className="max-w-3xl text-4xl font-bold capitalize tracking-tight text-foreground sm:text-6xl"
          >
            What our customers say
            <br className="hidden sm:block" />
            about collaborating with us
          </h2>
        </div>

        <TestimonialsSlider testimonials={testimonials} />
      </div>
    </section>
  );
}

export default TestimonialsSection;
