import type { ContactSectionData } from "./types";

interface ContactInfoProps {
  contact: ContactSectionData;
}

export default function ContactInfo({ contact }: ContactInfoProps) {
  return (
    <div className="lg:sticky lg:top-24">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-[#c9c9c9]" />

        <span className="text-[10px] font-medium uppercase tracking-[3px] text-[#555]">
          {contact.eyebrow}
        </span>
      </div>

      <h2 className="max-w-[500px] font-serif text-[42px] font-normal italic leading-[1.15] tracking-[-2px] sm:text-[52px] lg:text-[58px]">
        {contact.heading}
      </h2>

      <p className="mt-7 max-w-[400px] text-[14px] leading-[1.9] text-[#777]">
        {contact.description}
      </p>

      {/* Email */}
      <a
        href={`mailto:${contact.email}`}
        className="mt-8 inline-flex min-h-[54px] items-center gap-3 rounded-full border-2 border-[#9bb8d0] px-6 text-[11px] font-semibold tracking-wide transition-all duration-300 hover:bg-[#9bb8d0] hover:text-white"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>

        <span>{contact.email}</span>
      </a>

      {/* Phone */}
      {contact.phone && (
        <p className="mt-4 text-sm text-[#777]">{contact.phone}</p>
      )}

      {/* Social Links */}
      <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
        {contact.socialLinks?.map((social) => (
          <a
            key={social._key || social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#777] transition-colors hover:text-[#7298b8]"
          >
            {social.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
