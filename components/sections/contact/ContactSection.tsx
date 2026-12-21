import { Suspense } from "react";
import dynamic from "next/dynamic";
import { sanityFetch } from "@/sanity/lib/live";
import { CONTACT_QUERY } from "@/sanity/lib/queries";
import ContactInfo from "./ContactInfo";
import type { ContactSectionData, ContactSocialLink } from "./types";

const ContactForm = dynamic(() => import("./ContactForm"), {
  loading: () => (
    <div
      aria-hidden="true"
      className="min-h-[430px] w-full animate-pulse rounded-3xl border border-border bg-card/50"
    />
  ),
});

const DEFAULT_CONTACT: ContactSectionData = {
  eyebrow: "Get in touch",
  heading: "Let's Create Something Extraordinary Together.",
  description:
    "Currently accepting selected client commissions, full-stack consultant inquiries, and visual design creative collaborations worldwide.",
  email: "vijaysinghnegi672@gmail.com",
  formHeading: "Drop Vijay a line",
  serviceOptions: [
    "Web Design",
    "Frontend Development",
    "Full-stack Development",
    "UI/UX Design",
    "Website Redesign",
    "Other",
  ],
  submitLabel: "Submit Inquiry",
  socialLinks: [
    {
      _key: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/vijaysinghnegi672",
    },
    {
      _key: "github",
      label: "GitHub",
      url: "https://github.com/Vijaysinghnegi007",
    },
  ],
};

async function ContactContent() {
  const { data: contact } = await sanityFetch({
    query: CONTACT_QUERY,
  });

  const socialLinks: ContactSocialLink[] = (contact?.socialLinks ?? []).flatMap(
    (link) =>
      link.label && link.url
        ? [{ _key: link._key, label: link.label, url: link.url }]
        : [],
  );

  const contactData: ContactSectionData = {
    eyebrow: contact?.eyebrow || DEFAULT_CONTACT.eyebrow,
    heading: contact?.heading || DEFAULT_CONTACT.heading,
    description: contact?.description ?? DEFAULT_CONTACT.description,
    email: contact?.email || DEFAULT_CONTACT.email,
    phone: contact?.phone || undefined,
    formHeading: contact?.formHeading || DEFAULT_CONTACT.formHeading,
    formLabels: contact?.formLabels
      ? {
          name: contact.formLabels.name ?? undefined,
          email: contact.formLabels.email ?? undefined,
          phone: contact.formLabels.phone ?? undefined,
          company: contact.formLabels.company ?? undefined,
          service: contact.formLabels.service ?? undefined,
        }
      : undefined,
    placeholders: contact?.placeholders
      ? {
          name: contact.placeholders.name ?? undefined,
          email: contact.placeholders.email ?? undefined,
          phone: contact.placeholders.phone ?? undefined,
          company: contact.placeholders.company ?? undefined,
        }
      : undefined,
    serviceOptions: contact?.serviceOptions?.length
      ? contact.serviceOptions
      : DEFAULT_CONTACT.serviceOptions,
    submitLabel: contact?.submitLabel || DEFAULT_CONTACT.submitLabel,
    socialLinks: socialLinks.length ? socialLinks : DEFAULT_CONTACT.socialLinks,
  };

  return (
    <div className="container flex items-start md:justify-between gap-12 lg:flex-row lg:gap-24">
      <ContactInfo contact={contactData} />
      <ContactForm contact={contactData} />
    </div>
  );
}

export default function ContactSection() {
  return (
    <section
      aria-label="Contact"
      className="relative w-full overflow-hidden bg-background px-5 py-20 text-foreground sm:px-8 md:py-24 lg:px-12 lg:py-28"
    >
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="mx-auto min-h-120 container animate-pulse rounded-3xl bg-muted/20"
          />
        }
      >
        <ContactContent />
      </Suspense>
    </section>
  );
}
