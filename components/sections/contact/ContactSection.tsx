import { sanityFetch } from "@/sanity/lib/live";
import { CONTACT_QUERY } from "@/sanity/lib/queries";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import type { ContactSectionData, ContactSocialLink } from "./types";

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
      url: "https://www.linkedin.com/in/vijaysinghnegi672/",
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
          message: contact.formLabels.message ?? undefined,
        }
      : undefined,
    placeholders: contact?.placeholders
      ? {
          name: contact.placeholders.name ?? undefined,
          email:
            contact.placeholders.email &&
            !/example\.com/i.test(contact.placeholders.email)
              ? contact.placeholders.email
              : "you@email.com",
          phone: contact.placeholders.phone ?? undefined,
          company: contact.placeholders.company ?? undefined,
          message: contact.placeholders.message ?? undefined,
        }
      : undefined,
    serviceOptions: contact?.serviceOptions?.length
      ? contact.serviceOptions
      : DEFAULT_CONTACT.serviceOptions,
    submitLabel: contact?.submitLabel || DEFAULT_CONTACT.submitLabel,
    socialLinks: socialLinks.length ? socialLinks : DEFAULT_CONTACT.socialLinks,
  };

  return (
    <div className="container flex flex-col items-stretch gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-24">
      <ContactInfo contact={contactData} />
      <ContactForm contact={contactData} />
    </div>
  );
}

export default function ContactSection() {
  return (
    <section
      aria-label="Contact"
      className="relative w-full overflow-hidden px-5 py-20 text-foreground sm:px-8 md:py-24 lg:px-12 lg:py-28"
    >
      <ContactContent />
    </section>
  );
}
