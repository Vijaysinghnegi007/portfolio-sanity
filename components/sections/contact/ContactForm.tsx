"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

import { SlideSwapButton } from "@/components/ui/slide-swap-button";
import type { ContactFormProps, ContactFormValues } from "./types";

export default function ContactForm({ contact }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: contact.serviceOptions[0] ?? "",
    message: "",
  });

  const [submitStatus, setSubmitStatus] = useState<string>("");

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry - ${formData.name || "Website visitor"}`,
    );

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
        "",
        "Project details:",
        formData.message,
      ].join("\n"),
    );

    setSubmitStatus(
      `Opening your email app with this enquiry. If nothing opens, email ${contact.email} directly.`,
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const fieldClass = [
    "w-full rounded-xl border border-input",
    "bg-background/60 px-4 text-base text-foreground",
    "placeholder:text-muted-foreground/60",
    "outline-none transition-all duration-300",
    "focus:border-ring focus:ring-2 focus:ring-ring/20",
  ].join(" ");

  const inputClass = `${fieldClass} h-[52px]`;

  const labelClass =
    "mb-2 block text-[10px] font-medium uppercase tracking-[1.3px] text-muted-foreground";

  return (
    <div className="relative w-full min-w-0 rounded-[28px] border border-border bg-card p-5 shadow-sm sm:p-7 md:p-8 lg:max-w-xl lg:p-9">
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

      <form
        action={`mailto:${contact.email}`}
        method="post"
        encType="text/plain"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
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
              placeholder={contact.placeholders?.email || "you@email.com"}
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

        {/* Project details */}
        <div>
          <label htmlFor="contact-message" className={labelClass}>
            {contact.formLabels?.message || "Project Details"} *
          </label>

          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            placeholder={
              contact.placeholders?.message ||
              "Tell me about your project, goals, pages or features, and your preferred timeline."
            }
            value={formData.message}
            onChange={handleChange}
            className={`${fieldClass} min-h-[132px] resize-y py-3 leading-relaxed`}
          />
        </div>

        {/* Submit */}
        <SlideSwapButton type="submit" className="w-full">
          {contact.submitLabel || "Submit Inquiry"}
        </SlideSwapButton>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Your details are used only to reply to this enquiry. Submitting opens
          your email app with the message ready to send.
        </p>

        <p
          role="status"
          aria-live="polite"
          className="text-xs leading-relaxed text-brand-strong"
        >
          {submitStatus}
        </p>
      </form>
    </div>
  );
}
