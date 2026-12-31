"use client";

import Image from "next/image";
import { useState } from "react";

/* ------------------------------------------
   Types
------------------------------------------ */

interface TestimonialImage {
  url?: string | null;
  alt?: string | null;
}

export interface Testimonial {
  _id: string;
  name: string;
  position?: string;
  company?: string;
  testimonial: string;
  avatar?: TestimonialImage | null;
  companyLogo?: TestimonialImage | null;
  rating?: number;
  date?: string;
  linkedinUrl?: string;
  featured?: boolean;
  order?: number;
}

interface TestimonialsSliderProps {
  testimonials: Testimonial[];
}

/* ------------------------------------------
   Avatar Component
------------------------------------------ */

function Avatar({
  src,
  alt,
  name,
}: {
  src?: string | null;
  alt?: string | null;
  name?: string;
}) {
  const initials = (name || "Anonymous")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-card bg-muted text-xs font-semibold text-muted-foreground">
      {src ? (
        <Image
          src={src}
          alt={alt || name || "Profile image"}
          fill
          sizes="44px"
          className="object-cover"
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}

/* ------------------------------------------
   Main Slider
------------------------------------------ */

export function TestimonialsSlider({ testimonials }: TestimonialsSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="flex min-h-70 items-center justify-center rounded-lg border border-border bg-card p-8 text-center">
        <p className="text-sm text-muted-foreground">
          No testimonials available at the moment.
        </p>
      </div>
    );
  }

  const total = testimonials.length;
  const current = testimonials[activeIndex] ?? testimonials[0];

  const goToPrevious = () => {
    setActiveIndex((index) => (index - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((index) => (index + 1) % total);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(140px,1fr)]">
      {/* Testimonial card */}
      <article
        key={current._id}
        aria-live="polite"
        className="relative isolate flex min-h-85 flex-col justify-between overflow-hidden rounded-t-lg border border-border bg-card p-7 text-card-foreground sm:min-h-90 sm:p-9 lg:p-10 md:rounded-l-lg md:rounded-tr-none"
      >
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_0%,var(--accent),transparent_55%)] opacity-70"
        />

        {/* Testimonial content */}
        <div>
          {/* Profile images */}
          <div className="mb-9 flex items-center -space-x-3">
            <Avatar
              src={current.avatar?.url}
              alt={current.avatar?.alt}
              name={current.name}
            />

            {current.companyLogo?.url && (
              <Avatar
                src={current.companyLogo.url}
                alt={current.companyLogo.alt}
                name={current.company}
              />
            )}
          </div>

          {/* Quote */}
          <blockquote className="max-w-2xl text-[clamp(1.1rem,2.1vw,1.45rem)] leading-normal tracking-[-0.035em] text-card-foreground">
            {current.testimonial}
          </blockquote>
        </div>

        {/* Author information */}
        <footer className="mt-10 space-y-1">
          <p className="text-sm font-semibold text-card-foreground">
            {current.name}
          </p>

          {(current.position || current.company) && (
            <p className="text-xs text-muted-foreground">
              {[current.position, current.company].filter(Boolean).join(" at ")}
            </p>
          )}
        </footer>
      </article>

      {/* Navigation panel */}
      <aside
        aria-label="Testimonial navigation"
        className="flex flex-col justify-between rounded-b-lg border border-border bg-background text-foreground md:rounded-r-lg md:rounded-bl-none md:border-b-0"
      >
        {/* Counter */}
        <div className="flex min-h-16 items-start justify-end px-6 py-5">
          <span
            className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground"
            aria-label={`Testimonial ${activeIndex + 1} of ${total}`}
          >
            {String(activeIndex + 1).padStart(2, "0")}
            {" OF "}
            {String(total).padStart(2, "0")}
            {" //"}
          </span>
        </div>

        {/* Navigation buttons */}
        <div className="mt-auto grid grid-cols-2 md:grid-cols-1">
          {/* Previous */}
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous testimonial"
            className="group flex min-h-16 items-center justify-between gap-3 border-t border-border px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <span className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-1"
              >
                ←
              </span>
              Previous
            </span>
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next testimonial"
            className="group flex min-h-16 items-center justify-end gap-3 border border-border px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand md:border-l-0"
          >
            Next
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
