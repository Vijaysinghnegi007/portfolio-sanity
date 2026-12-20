"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { ContactSectionData, ContactFormData } from "./types";

interface ContactFormProps {
  contact: ContactSectionData;
}

export default function ContactForm({ contact }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: contact.serviceOptions?.[0] ?? "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio Inquiry - ${formData.name}`);

    const body = encodeURIComponent(`
Hello Vijay,

I would like to discuss a project with you.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Company: ${formData.company || "Not provided"}
Service: ${formData.service}
    `);

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "h-[47px] w-full rounded-2xl border border-[#dedede] bg-transparent px-4 text-[13px] text-[#222] outline-none transition-all duration-300 placeholder:text-[#b7b7b7] focus:border-[#87aaca] focus:ring-2 focus:ring-[#87aaca]/10";

  const labelClass =
    "mb-2 block text-[9px] font-medium uppercase tracking-[1.2px] text-[#777]";

  return (
    <div className="rounded-[30px] border border-[#dededb] bg-transparent p-6 sm:p-8 lg:p-9">
      {/* Form Heading */}
      <div className="mb-8 flex items-center gap-3">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#83a7c5"
          strokeWidth="1.5"
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>

        <span className="font-mono text-[10px] font-semibold uppercase tracking-[2px] text-[#829eb8]">
          {contact.formHeading}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name & Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Your Full Name *
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Your Email Address *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Phone & Company */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={labelClass}>
              Contact Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 00000 00000"
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="company" className={labelClass}>
              Company / Organization
            </label>

            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Your Company"
              value={formData.company}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Service Selection */}
        <div>
          <label htmlFor="service" className={labelClass}>
            Service of Interest
          </label>

          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer appearance-none`}
          >
            {contact.serviceOptions?.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="group flex h-[53px] w-full items-center justify-center gap-3 rounded-2xl border-2 border-[#91b0cb] text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555] transition-all duration-300 hover:bg-[#91b0cb] hover:text-white"
        >
          {contact.submitLabel || "Submit Inquiry"}

          <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </form>
    </div>
  );
}
