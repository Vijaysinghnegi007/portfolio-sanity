import Image from "next/image";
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

    if (!["https:", "http:"].includes(url.protocol)) {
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

function ProjectCard({ project, index, total }: ProjectCardProps) {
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

  return (
    <article
      id={slug ? `project-${slug}` : undefined}
      aria-label={`${title}, project ${index + 1} of ${total}`}
      className="relative grid h-full grid-cols-1 items-center gap-6 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-12 xl:px-16"
    >
      {/* Decorative project identity */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-16 select-none text-[clamp(5rem,15vw,14rem)] font-black leading-none tracking-tighter text-[var(--projects-accent)] opacity-[0.07] sm:left-8 lg:left-12"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Project image */}
      <div className="relative z-10 w-full">
        <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          {/* Theme glow */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_50%,var(--projects-glow),transparent_75%)] opacity-70" />

          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              unoptimized
              sizes="(max-width: 1024px) 88vw, 48vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-card via-background to-[var(--projects-glow)]">
              <span className="text-[clamp(4rem,12vw,10rem)] font-bold tracking-tighter text-[var(--projects-accent)] opacity-20">
                {title.charAt(0).toUpperCase()}
              </span>
            </div>
          )}

          {/* Image overlay */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-background/50 via-transparent to-background/10" />

          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/80">
            <span className="size-1.5 rounded-full bg-[var(--projects-accent)]" />
            Project / {String(index + 1).padStart(2, "0")}
          </div>

          <span
            aria-hidden="true"
            className="absolute right-4 top-3 z-20 font-mono text-xs text-white/70"
          >
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Project information */}
      <div className="relative z-10 flex w-full flex-col gap-5 lg:pl-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--projects-accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span aria-hidden="true" className="h-px w-8 bg-border" />

          <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {category}
          </span>
        </div>

        <div className="space-y-4">
          <h3 className="max-w-xl text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
            {title}
            <span className="text-[var(--projects-accent)]">.</span>
          </h3>

          {project.tagline && (
            <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
              {project.tagline}
            </p>
          )}
        </div>

        <div className="h-px w-full bg-border" />

        {technologies.length > 0 && (
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Built with
            </p>

            <TechnologyList technologies={technologies} />
          </div>
        )}

        {(liveUrl || githubUrl) && (
          <div className="flex flex-wrap items-center gap-6 pt-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-[var(--projects-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--projects-accent)]"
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
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--projects-accent)]"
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

export default ProjectCard;
