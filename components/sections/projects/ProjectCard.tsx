import Image from "next/image";
import { SITE_URL } from "@/lib/site";

import type { Project, Technology } from "./types";

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
};

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="size-4 shrink-0"
    >
      <path
        d="M7 17 17 7M7 7h10v10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatCategory(category: string) {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getSafeExternalUrl(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const pathname = url.pathname.toLowerCase();

    if (!["https:", "http:"].includes(url.protocol)) {
      return null;
    }

    if (hostname === "example.com" || hostname.endsWith(".example.com")) {
      return null;
    }

    if (hostname === "github.com" && pathname.startsWith("/johndoe")) {
      return null;
    }

    if (hostname === "portfolio-sanity-beta.vercel.app") {
      return SITE_URL;
    }

    const normalized = `${hostname}${pathname}`;
    if (
      [
        "github.com/vijaysinghnegi007/axel-web",
        "github.com/vijaysinghnegi007/lsm",
        "github.com/magicuidesign/magicui/tree/feat/swap-button",
      ].includes(normalized)
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function TechnologyList({ technologies }: { technologies: Technology[] }) {
  if (!technologies.length) return null;

  return (
    <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <li
          key={technology._id}
          className="rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[11px] text-muted-foreground"
        >
          {technology.title}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCard({
  project,
  index,
  total,
}: ProjectCardProps) {
  const technologies =
    project.technologies?.filter((technology): technology is Technology =>
      Boolean(technology?._id && technology?.title),
    ) ?? [];

  const liveUrl = getSafeExternalUrl(project.liveUrl);
  const githubUrl = getSafeExternalUrl(project.githubUrl);

  const title = project.title ?? "Untitled Project";

  const category = project.category
    ? formatCategory(project.category)
    : "Selected Work";

  const imageUrl = project.coverImage?.url;

  const imageAlt = project.coverImage?.alt || `${title} project preview`;

  const slug = project.slug?.current;

  const number = String(index + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");

  return (
    <article
      id={slug ? `project-${slug}` : undefined}
      aria-label={`${title}, project ${index + 1} of ${total}`}
      className="relative mx-auto grid min-h-svh w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 max-lg:border-b max-lg:border-border max-lg:last:border-b-0 lg:min-h-0 lg:w-full lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:rounded-3xl lg:border lg:border-border lg:bg-card/40 lg:p-8 lg:shadow-2xl xl:gap-12 xl:p-10"
    >
      {/* Decorative project number */}
      <span
        aria-hidden="true"
        data-number={number}
        className="decorative-number pointer-events-none absolute left-0 top-4 z-0 select-none font-sans text-[clamp(7rem,18vw,18rem)] font-black leading-none tracking-tighter text-brand opacity-[0.07] sm:top-8 lg:left-6 lg:top-6"
      />

      {/* Project image */}
      <div className="relative z-10 w-full">
        <div className="group relative aspect-16/11 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl lg:aspect-16/10">
          {/* Image glow */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,var(--projects-glow),transparent_75%)] opacity-60" />

          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              unoptimized
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-card via-background to-muted">
              <span
                aria-hidden="true"
                data-letter={title.charAt(0).toUpperCase()}
                className="decorative-letter select-none text-[clamp(6rem,15vw,13rem)] font-bold leading-none tracking-tighter text-brand opacity-20"
              />
            </div>
          )}

          {/* Image overlay */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-background/40 via-transparent to-background/10" />

          {/* Image metadata */}
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2.5 rounded-full border border-border/60 bg-background/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground backdrop-blur-sm sm:bottom-5 sm:left-5">
            <span className="size-2 rounded-full bg-brand" />
            Project / {number}
          </div>

          <span
            aria-hidden="true"
            className="absolute right-4 top-4 z-20 rounded-full border border-border/60 bg-background/80 px-3 py-1.5 font-mono text-[10px] tabular-nums tracking-[0.16em] text-muted-foreground backdrop-blur-sm sm:right-5 sm:top-5"
          >
            {number} / {totalNumber}
          </span>
        </div>
      </div>

      {/* Project information */}
      <div className="relative z-10 flex w-full flex-col gap-7">
        {/* Category */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-semibold text-brand-strong">
            {number}
          </span>

          <span aria-hidden="true" className="h-px w-8 bg-brand" />

          <span className="rounded-full border border-border bg-card/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {category}
          </span>
        </div>

        {/* Title and description */}
        <div className="space-y-5">
          <h3 className="max-w-xl text-balance text-3xl font-bold leading-[1.02] tracking-tight text-foreground sm:text-3xl lg:text-4xl xl:text-5xl">
            {title}
          </h3>

          {project.tagline && (
            <p className="max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
              {project.tagline}
            </p>
          )}
        </div>

        {/* Separator */}
        <div className="h-px w-full bg-border" />

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="space-y-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Technologies
            </p>

            <TechnologyList technologies={technologies} />
          </div>
        )}

        {/* Project links */}
        {(liveUrl || githubUrl) && (
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-brand inline-flex min-h-11 items-center gap-2 text-sm font-medium"
              >
                Live Project
                <span className="sr-only">
                  {" "}
                  for {title} (opens in a new tab)
                </span>
                <ExternalLinkIcon />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-brand inline-flex min-h-11 items-center gap-2 text-sm font-medium"
              >
                Source Code
                <span className="sr-only">
                  {" "}
                  for {title} on GitHub (opens in a new tab)
                </span>
                <ExternalLinkIcon />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
