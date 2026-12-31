import { SlideSwapButton } from "@/components/ui/slide-swap-button";
import type { ContactInfoProps } from "./types";

export default function ContactInfo({ contact }: ContactInfoProps) {
  return (
    <div className="flex w-full min-w-0 flex-col items-start">
      {/* Eyebrow */}
      <div className="mb-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="eyebrow-line h-0.5 w-10 rounded-full"
        />

        <span className="font-mono text-[10px] font-semibold uppercase tracking-[2.5px] text-brand-strong">
          {contact.eyebrow}
        </span>
      </div>

      {/* Heading */}
      <h2 className="heading-2 max-w-2xl whitespace-pre-line">
        {contact.heading}
      </h2>

      {/* Description */}
      <p className="mt-8 max-w-112.5 text-sm leading-[1.9] text-muted-foreground sm:text-base">
        {contact.description}
      </p>

      {/* Email */}
      <div className="mt-9 max-w-full">
        <SlideSwapButton
          href={`mailto:${contact.email}`}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          }
        >
          <span className="break-all normal-case tracking-[0.08em]">
            {contact.email}
          </span>
        </SlideSwapButton>
      </div>

      {/* Phone */}
      {contact.phone && (
        <a
          href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
          className="link-brand mt-4 text-sm font-medium"
        >
          {contact.phone}
        </a>
      )}

      {/* Social Links */}
      {contact.socialLinks && contact.socialLinks.length > 0 && (
        <nav
          aria-label="Social media links"
          className="mt-12 flex flex-wrap gap-x-7 gap-y-4"
        >
          {contact.socialLinks.map((social) => (
            <a
              key={social._key || social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] font-semibold uppercase tracking-[1.5px] text-brand-strong underline-offset-4 transition-colors duration-300 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {social.label}
              <span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
