import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type FooterLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "button" | "text";
  arrow?: boolean;
  external?: boolean;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export default function FooterLink({
  href,
  children,
  variant = "text",
  arrow = false,
  external = false,
  className = "",
  ...props
}: FooterLinkProps) {
  const baseStyles =
    "group inline-flex w-fit items-center gap-3 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

  const variantStyles = {
    button:
      "min-h-11 rounded-full border border-current/30 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.12em] hover:bg-foreground hover:text-background",
    text: "text-sm text-foreground/65 hover:text-foreground",
  };

  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>

      {arrow && (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          {external ? "↗" : "→"}
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
