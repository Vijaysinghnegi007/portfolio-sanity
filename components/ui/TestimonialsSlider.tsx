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
  size = "size-10",
}: {
  src?: string | null;
  alt?: string | null;
  name?: string;
  size?: string;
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
    <div
      className={`relative ${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#18232D] bg-white text-xs font-semibold text-neutral-900`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt || name || "Profile image"}
          fill
          sizes="40px"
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

  /* Empty state */
  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="flex min-h-[280px] items-center justify-center border border-white/10 bg-[#101820] p-8 text-center">
        <p className="text-sm text-white/50">
          No testimonials available at the moment.
        </p>
      </div>
    );
  }

  const total = testimonials.length;
  const current = testimonials[activeIndex] ?? testimonials[0];

  /* Navigation */
  const goToPrevious = () => {
    setActiveIndex((index) => (index - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((index) => (index + 1) % total);
  };

  return (
    <div className="grid grid-cols-1 gap-0 md:grid-cols-[minmax(0,3fr)_minmax(140px,1fr)]">
      {/* ----------------------------------
          Testimonial Card
      ---------------------------------- */}

      <article
        key={current._id}
        aria-live="polite"
        className="relative flex min-h-[340px] flex-col justify-between overflow-hidden border border-white/[0.06] bg-[#101820] p-7 text-white sm:min-h-[360px] sm:p-9 lg:p-10"
      >
        {/* Background gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(112,172,207,0.35),transparent_48%),radial-gradient(ellipse_at_85%_60%,rgba(105,139,165,0.3),transparent_48%)]"
        />

        {/* Top content */}
        <div className="relative z-10">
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

          {/* Testimonial */}
          <blockquote className="max-w-2xl text-[clamp(1.1rem,2.1vw,1.45rem)] leading-[1.5] tracking-[-0.035em] text-white/95">
            {current.testimonial}
          </blockquote>
        </div>

        {/* Author information */}
        <footer className="relative z-10 mt-10 space-y-1">
          <p className="text-sm font-semibold text-white">{current.name}</p>

          {(current.position || current.company) && (
            <p className="text-xs text-white/55">
              {[current.position, current.company].filter(Boolean).join(" at ")}
            </p>
          )}
        </footer>
      </article>

      {/* ----------------------------------
          Navigation Panel
      ---------------------------------- */}

      <aside
        aria-label="Testimonial navigation"
        className="flex flex-col justify-between border-x border-b border-white/[0.08] text-white md:border-b-0 md:border-r"
      >
        {/* Counter */}
        <div className="flex min-h-16 items-start justify-end px-6 py-5">
          <span
            className="font-mono text-[10px] tracking-[0.18em] text-white/60"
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
            className="group flex min-h-16 items-center justify-between gap-3 border-t border-white/[0.08] px-5 text-xs transition-colors hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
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
            className="group flex min-h-16 items-center justify-between gap-3 border-l border-t border-white/[0.08] px-5 text-xs transition-colors hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white md:border-l-0"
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
