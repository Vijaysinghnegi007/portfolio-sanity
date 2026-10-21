"use client";
import { motion, useReducedMotion } from "motion/react";
import FooterLink from "@/components/ui/FooterLink";

const footerSocials = [
  {
    label: "GitHub",
    href: "https://github.com/Vijaysinghnegi007",
  },
  // Add your verified LinkedIn and Instagram URLs here.
];

export default function StickyFooter() {
  const reduceMotion = useReducedMotion();

  return (
    <footer
      id="contact"
      aria-labelledby="footer-title"
      className="sticky bottom-0 z-0 flex min-h-[480px] flex-col justify-between overflow-hidden bg-background px-5 pb-5 pt-20 text-foreground sm:px-8 lg:min-h-[560px] lg:px-10 lg:pt-24"
    >
      <div className="flex flex-1 items-start justify-between gap-6">
        <div className="max-w-3xl">
          <motion.h2
            id="footer-title"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Let&apos;s build
            <br />
            something great.
          </motion.h2>

          <div className="mt-7 flex flex-wrap gap-3">
            <FooterLink
              href="mailto:YOUR_EMAIL@example.com"
              variant="button"
              arrow
            >
              Get in touch
            </FooterLink>

            <FooterLink href="#projects" variant="button" arrow>
              Explore my work
            </FooterLink>
          </div>
        </div>

        <nav
          aria-label="Social links"
          className="hidden flex-col gap-1 sm:flex"
        >
          {footerSocials.map((social) => (
            <FooterLink key={social.label} href={social.href} external>
              {social.label}
            </FooterLink>
          ))}
        </nav>
      </div>

      <div className="mt-16">
        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="select-none whitespace-nowrap text-[20vw] font-bold leading-[0.8] tracking-[-0.085em] sm:text-[22vw] lg:text-[18vw]"
        >
          LET&apos;S TALK
        </motion.div>

        <div className="mt-7 flex flex-col justify-between gap-3 border-t border-foreground/20 pt-4 text-[10px] text-foreground/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} — Portfolio</p>

          <FooterLink href="#top" arrow>
            Back to top
          </FooterLink>

          <p>Designed &amp; developed with care.</p>
        </div>
      </div>
    </footer>
  );
}
