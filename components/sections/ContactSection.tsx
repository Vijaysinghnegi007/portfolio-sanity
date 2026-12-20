"use client";

import type { FormEvent } from "react";

const services = [
  "Website Design",
  "Frontend Development",
  "UI/UX Design",
  "Website Redesign",
  "Landing Page",
  "Other",
];

export default function ContactSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const firstName = String(data.get("firstName") || "");
    const lastName = String(data.get("lastName") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const projectType = String(data.get("projectType") || "");
    const budget = String(data.get("budget") || "");
    const message = String(data.get("message") || "");
    const selectedServices = data.getAll("services").join(", ");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${firstName} ${lastName}`,
    );

    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Project Type: ${projectType}\n` +
        `Budget: ${budget}\n` +
        `Services: ${selectedServices}\n\n` +
        `Message:\n${message}`,
    );

    window.location.href = `mailto:vijaysinghnegi672@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#05070B] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36"
    >
      {/* Ambient blue lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#1769FF]/[0.08] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1600px]">
        {/* Section heading */}
        <div className="mb-20 lg:mb-28">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-[#4D8DFF]">
            / 06 — Let's connect
          </p>

          <h2 className="font-heading text-[clamp(4rem,11vw,10rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
            Let's
            <span className="text-[#4385FF]"> Talk.</span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-7 text-white/50 sm:text-lg">
            Have an idea, a project, or an opportunity in mind? Let's turn your
            vision into something meaningful through thoughtful design and
            development.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.8fr_2fr] lg:gap-20">
          {/* Left information */}
          <aside className="flex flex-col justify-between gap-14">
            <div>
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-white/35">
                GET IN TOUCH
              </p>

              <p className="max-w-sm text-sm leading-7 text-white/55 sm:text-base">
                I'm always interested in working on meaningful digital
                experiences. Whether you're a startup, business, or creative
                agency, I'd love to hear what you're building.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  EMAIL ME
                </p>

                <a
                  href="mailto:vijaysinghnegi672@gmail.com"
                  className="break-all text-sm text-white transition-colors hover:text-[#4385FF]"
                >
                  vijaysinghnegi672@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  BASED IN
                </p>

                <p className="text-sm text-white/75">Dehradun, India</p>
              </div>

              <div>
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  FIND ME ONLINE
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
                  <a
                    href="https://www.linkedin.com/in/vijaysinghnegi672"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/55 transition-colors hover:text-[#4385FF]"
                  >
                    LinkedIn ↗
                  </a>

                  <a
                    href="https://github.com/Vijaysinghnegi007"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/55 transition-colors hover:text-[#4385FF]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              <div className="contact-field">
                <label htmlFor="firstName">FIRST NAME</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Your first name"
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="lastName">LAST NAME</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Your last name"
                  autoComplete="family-name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">EMAIL ADDRESS</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="phone">PHONE NUMBER (OPTIONAL)</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  autoComplete="tel"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="projectType">PROJECT TYPE</label>
                <select
                  id="projectType"
                  name="projectType"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select project type
                  </option>
                  <option>Freelance Project</option>
                  <option>Full-time Opportunity</option>
                  <option>Collaboration</option>
                  <option>Consultation</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="budget">PROJECT BUDGET</label>
                <select id="budget" name="budget" defaultValue="">
                  <option value="" disabled>
                    Select your budget
                  </option>
                  <option>Below ₹10,000</option>
                  <option>₹10,000 – ₹25,000</option>
                  <option>₹25,000 – ₹50,000</option>
                  <option>₹50,000 – ₹1,00,000</option>
                  <option>Above ₹1,00,000</option>
                  <option>Let's discuss</option>
                </select>
              </div>
            </div>

            {/* Services */}
            <fieldset>
              <legend className="mb-5 text-sm text-white/85">
                What do you need help with?
                <span className="ml-2 text-white/35">
                  (Select all that apply)
                </span>
              </legend>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {services.map((service) => (
                  <label
                    key={service}
                    className="group flex cursor-pointer items-center gap-3 text-sm text-white/50 transition-colors hover:text-white"
                  >
                    <input
                      type="checkbox"
                      name="services"
                      value={service}
                      className="h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-[3px] border border-white/30 bg-transparent checked:border-[#4385FF] checked:bg-[#4385FF] checked:before:block checked:before:text-center checked:before:text-[11px] checked:before:font-bold checked:before:text-white checked:before:content-['✓'] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4385FF]"
                    />
                    {service}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Message */}
            <div className="contact-field">
              <label htmlFor="message">TELL ME ABOUT YOUR PROJECT</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Share your idea, goals, timeline or anything I should know..."
                required
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-xs leading-6 text-white/35">
                Your details will only be used to respond to your enquiry.
              </p>

              <button
                type="submit"
                className="group inline-flex min-h-14 items-center justify-center gap-5 rounded-sm bg-[#4385FF] px-9 text-sm font-medium text-white transition-all duration-300 hover:bg-[#2869E8] hover:shadow-[0_0_35px_rgba(67,133,255,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4385FF]"
              >
                Send Message
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Bottom line */}
        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            AVAILABLE FOR SELECT PROJECTS
          </p>

          <a
            href="mailto:vijaysinghnegi672@gmail.com"
            className="text-xs text-white/45 transition-colors hover:text-[#4385FF]"
          >
            Have something in mind? Let's build it.
          </a>
        </div>
      </div>
    </section>
  );
}
