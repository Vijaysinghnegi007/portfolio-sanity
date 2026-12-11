import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SocialIcon, type SocialPlatform } from "@/components/ui/social-icons";

const EMAIL = "hello@vijaynegi.dev";

const footerLinks = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
] as const;

const socialLinks: { platform: SocialPlatform; href: string; label: string }[] =
  [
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
    // Add these when you have the actual handles for Instagram and Behance:
    // { platform: "instagram", href: "https://instagram.com/<handle>", label: "Instagram" },
    // { platform: "behance", href: "https://behance.net/<handle>", label: "Behance" },
  ];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

export default function PortfolioFooter() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-border bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--foreground)_8%,transparent),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 md:px-10 lg:px-12">
        {/* CTA */}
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
            <a
              href={`mailto:${EMAIL}`}
              className={`group inline-flex items-center gap-3 rounded-full border border-foreground bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground ${focusRing}`}
            >
              Let&apos;s talk
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link
              href="/"
              className={`inline-block text-xl font-semibold tracking-tight ${focusRing}`}
            >
              Vijay<span className="text-muted-foreground">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Web Designer &amp; Frontend Developer focused on building
              thoughtful digital experiences.
            </p>
          </div>

          <nav aria-labelledby="footer-nav-heading">
            <h3
              id="footer-nav-heading"
              className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
            >
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className={`text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Connect
            </h3>
            <ul className="flex flex-wrap gap-3">
              {socialLinks.map(({ platform, href, label }) => (
                <li key={platform}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    title={label}
                    className={`flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background ${focusRing}`}
                  >
                    <SocialIcon platform={platform} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Vijay Negi. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Designed &amp; built with care.
          </p>
          <a
            href="#top"
            className={`inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
          >
            Back to top
            <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
