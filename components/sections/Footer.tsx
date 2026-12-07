import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { SocialIcon, type SocialPlatform } from "@/components/ui/social-icons";

const socialLinks: {
  platform: SocialPlatform;
  href: string;
  label: string;
}[] = [
  {
    platform: "github",
    href: "https://github.com/Vijaysinghnegi007",
    label: "GitHub",
  },
  {
    platform: "linkedin",
    href: "https://www.linkedin.com/in/vijaysinghnegi672/",
    label: "LinkedIn",
  },
  {
    platform: "instagram",
    href: "https://instagram.com/",
    label: "Instagram",
  },
  {
    platform: "behance",
    href: "https://behance.net/",
    label: "Behance",
  },
];

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function PortfolioFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background text-foreground">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,var(--foreground)/8%,transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 md:px-10 lg:px-12">
        {/* Main CTA */}
        <div className="grid gap-12 border-b border-border pb-16 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Have a project in mind?
            </p>

            <h2 className="max-w-xl text-4xl font-semibold tracking-tight md:text-6xl">
              Let&apos;s create something{" "}
              <span className="text-muted-foreground">meaningful.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <p className="max-w-sm text-sm leading-7 text-muted-foreground md:text-right">
              I&apos;m always open to discussing new projects, creative ideas,
              and opportunities to be part of your vision.
            </p>

            <Link
              href="mailto:hello@vijaynegi.dev"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground"
            >
              Let&apos;s talk
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link
              href="/"
              className="inline-block text-xl font-semibold tracking-tight"
            >
              Vijay<span className="text-muted-foreground">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Web Designer & Frontend Developer focused on building thoughtful
              digital experiences.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </h3>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Connect
            </h3>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <SocialIcon platform={social.platform} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Vijay Negi. All rights reserved.
          </p>

          <p className="text-xs text-muted-foreground">
            Designed & built with care.
          </p>

          <Link
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
