"use client";

import Image from "next/image";
import type { Credential } from "./types";

interface CredentialCardProps {
  credential: Credential;
  index: number;
  onPreview: (credential: Credential) => void;
}

const categoryLabels = {
  achievement: "Achievement",
  certification: "Certification",
  badge: "Digital Badge",
};

export function CredentialCard({
  credential,
  onPreview,
}: CredentialCardProps) {
  const isFeatured = credential.variant === "featured";
  const isCompact = credential.variant === "compact";

  return (
    <article
      className={[
        "group relative flex min-w-0 flex-col overflow-hidden",
        "rounded-2xl border border-border",
        "p-5 hover:bg-accent/60",
        "transition-[transform,background-color,border-color] duration-300",
        "hover:-translate-y-1 motion-reduce:transform-none",
        isFeatured ? "sm:col-span-2 sm:row-span-2" : "col-span-1",
      ].join(" ")}
    >
      {/* Top information */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="rounded-full border border-border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em]">
          {categoryLabels[credential.category]}
        </span>

        <span className="text-sm text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
          ↗
        </span>
      </div>

      {/* Credential artwork */}
      <a
        href={credential.image}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          event.preventDefault();
          onPreview(credential);
        }}
        aria-label={`Preview ${credential.title}`}
        className={[
          "relative mt-5 flex w-full items-center justify-center",
          "overflow-hidden rounded-xl border border-border",
          "p-3 transition-colors group-hover:border-brand/60",
          "focus-visible:outline-2 focus-visible:outline-offset-4",
          "focus-visible:outline-brand",
          isFeatured ? "aspect-16/8" : "aspect-16/10",
        ].join(" ")}
      >
        <Image
          src={credential.image}
          alt={`${credential.title} credential artwork`}
          fill
          unoptimized
          sizes={
            isFeatured
              ? "(max-width: 640px) 100vw, 66vw"
              : "(max-width: 640px) 100vw, 25vw"
          }
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </a>

      {/* Credential details */}
      <div className="mt-auto pt-5">
        <p className="text-xs font-medium">{credential.issuer}</p>

        <h3
          className={[
            "mt-2 font-semibold tracking-tight",
            isFeatured ? "text-2xl sm:text-3xl" : "text-lg",
          ].join(" ")}
        >
          {credential.title}
        </h3>

        {!isCompact && (
          <p className="mt-2 max-w-md text-sm leading-relaxed">
            {credential.description}
          </p>
        )}

        {credential.date && <p className="mt-3 text-xs">{credential.date}</p>}

        {credential.credentialUrl && (
          <a
            href={credential.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-brand mt-4 inline-flex font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
          >
            Verify credential ↗
          </a>
        )}
      </div>

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full blur-3xl transition-colors duration-500 group-hover:bg-muted"
      />
    </article>
  );
}
