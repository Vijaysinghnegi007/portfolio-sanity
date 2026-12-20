import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import { client } from "@/sanity/lib/client";
import type { ContactSectionData } from "./types";

const CONTACT_QUERY = `*[_type == "contactSection"][0] {
  eyebrow,
  heading,
  description,
  email,
  phone,
  formHeading,
  serviceOptions,
  submitLabel,
  socialLinks[] {
    _key,
    label,
    url
  }
}`;

export default async function ContactSection() {
  const contact = await client.fetch<ContactSectionData | null>(
    CONTACT_QUERY,
    {},
    { next: { revalidate: 60 } },
  );

  if (!contact) return null;

  return (
    <section
      id="contact"
      className="w-full bg-[#f9f9f7] px-5 py-20 text-[#171717] sm:px-10 lg:px-[4%] lg:py-28"
    >
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <ContactInfo contact={contact} />

        <ContactForm contact={contact} />
      </div>
    </section>
  );
}
