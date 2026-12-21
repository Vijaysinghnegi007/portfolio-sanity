"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

import { motion } from "motion/react";

import type { ContactFormProps, ContactFormValues } from "./types";

export default function ContactForm({ contact }: ContactFormProps) {
  // Hydration-safe reduced motion preference
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreference = () => {
      setShouldReduceMotion(mediaQuery.matches);
    };

    updateMotionPreference();

    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const [formData, setFormData] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: contact.serviceOptions[0] ?? "",
  });

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio Inquiry - ${formData.name}`);

    const body = encodeURIComponent(
      [
        "Hello Vijay,",
        "",
        "I would like to discuss a project with you.",
        "",
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone || "Not provided"}`,
        `Company: ${formData.company || "Not provided"}`,
        `Service: ${formData.service}`,
      ].join("\n"),
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const inputClass = [
    "h-[50px] w-full rounded-xl border border-input",
    "bg-background/60 px-4 text-sm text-foreground",
    "placeholder:text-muted-foreground/60",
    "outline-none transition-all duration-300",
    "focus:border-ring focus:ring-2 focus:ring-ring/20",
  ].join(" ");

  const labelClass =
    "mb-2 block text-[9px] font-medium uppercase tracking-[1.3px] text-muted-foreground";

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: "easeOut",
      }}
      className="relative w-full rounded-[28px] border border-border bg-card p-5 shadow-sm sm:p-7 md:p-8 lg:p-9"
    >
      {/* Form Header */}
      <div className="mb-9 flex items-center gap-3">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>

        <span className="font-mono text-[10px] font-semibold uppercase tracking-[2px] text-muted-foreground">
          {contact.formHeading}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name & Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              {contact.formLabels?.name || "Your Full Name"} *
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder={contact.placeholders?.name || "Jane Doe"}
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>
              {contact.formLabels?.email || "Your Email Address"} *
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder={contact.placeholders?.email || "name@example.com"}
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Phone & Company */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-phone" className={labelClass}>
              {contact.formLabels?.phone || "Contact Number"}
            </label>

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              maxLength={25}
              autoComplete="tel"
              placeholder={contact.placeholders?.phone || "+91 00000 00000"}
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-company" className={labelClass}>
              {contact.formLabels?.company || "Company / Organization"}
            </label>

            <input
              id="contact-company"
              name="company"
              type="text"
              maxLength={150}
              autoComplete="organization"
              placeholder={contact.placeholders?.company || "Your Company"}
              value={formData.company}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Service Selection */}
        <div>
          <label htmlFor="contact-service" className={labelClass}>
            {contact.formLabels?.service || "Service of Interest"}
          </label>

          <div className="relative">
            <select
              id="contact-service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className={`${inputClass} cursor-pointer appearance-none pr-10`}
            >
              {contact.serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              ▾
            </span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="group flex h-[58px] w-full items-center justify-center gap-3 rounded-2xl border border-primary/70 bg-transparent px-5 text-[11px] font-semibold uppercase tracking-[1.5px] text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {contact.submitLabel || "Submit Inquiry"}

          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { x: [0, 4, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            →
          </motion.span>
        </button>
      </form>
    </motion.div>
  );
}
