import type { ContactInfoProps } from "./types";

export default function ContactInfo({ contact }: ContactInfoProps) {
  return (
    <div className="flex flex-col items-start">
      {/* Eyebrow */}
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-9 bg-border" />

        <span className="text-[10px] font-medium uppercase tracking-[3px] text-muted-foreground">
          {contact.eyebrow}
        </span>
      </div>

      {/* Heading */}
      <h2 className=" whitespace-pre-line  max-w-2xl text-[clamp(3rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
        {contact.heading}
      </h2>

      {/* Description */}
      <p className="mt-8 max-w-112.5 text-sm leading-[1.9] text-muted-foreground sm:text-base">
        {contact.description}
      </p>

      {/* Email */}
      <a
        href={`mailto:${contact.email}`}
        className="group mt-9 inline-flex min-h-[58px] max-w-full items-center gap-3 rounded-full border border-primary/60 px-5 text-xs font-semibold tracking-wide text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:px-8"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>

        <span className="break-all">{contact.email}</span>
      </a>

      {/* Phone */}
      {contact.phone && (
        <a
          href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
          className="mt-4 text-sm text-muted-foreground transition-colors hover:text-foreground"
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
              className="text-[10px] font-medium uppercase tracking-[1.5px] text-muted-foreground transition-colors duration-300 hover:text-foreground"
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
