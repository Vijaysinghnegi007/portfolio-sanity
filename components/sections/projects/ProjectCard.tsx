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

/**
 * Formats category names.
 * Example: ai-ml -> Ai Ml
 */
function formatCategory(category: string) {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Only allow valid HTTP/HTTPS external URLs.
 */
function getSafeExternalUrl(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

/**
 * Displays project technologies.
 */
function TechnologyList({ technologies }: { technologies: Technology[] }) {
  if (!technologies.length) return null;

  return (
    <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <li
          key={technology._id}
          className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground"
        >
          {technology.title}
        </li>
      ))}
    </ul>
  );
}

/**
 * Individual project card.
 */
function ProjectCard({ project, index, total }: ProjectCardProps) {
  const technologies =
    project.technologies?.filter((technology): technology is Technology =>
      Boolean(technology?._id && technology?.title),
    ) ?? [];

  const liveUrl = getSafeExternalUrl(project.liveUrl);
  const githubUrl = getSafeExternalUrl(project.githubUrl);

  const category = project.category
    ? formatCategory(project.category)
    : "Selected Work";

  return (
    <article
      id={project.slug?.current ? `project-${project.slug.current}` : undefined}
      style={{ zIndex: index + 1 }}
      className="
        group relative grid grid-cols-1 items-center gap-10
        border-t border-border bg-background
        px-5 py-12
        sm:px-8 sm:py-16
        lg:sticky lg:top-0 lg:min-h-screen
        lg:grid-cols-[0.8fr_1.2fr]
        lg:gap-16 lg:px-16 lg:py-20
        xl:px-20
      "
    >
      {/* Project information */}
      <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-6">
        {/* Project number and category */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-[var(--projects-accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />

          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {category}
          </span>
        </div>

        {/* Project title and description */}
        <div className="space-y-4">
          <h3 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {project.title}
          </h3>

          {project.tagline && (
            <p className="max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
              {project.tagline}
            </p>
          )}
        </div>

        {/* Technologies */}
        <TechnologyList technologies={technologies} />

        {/* Project links */}
        {(liveUrl || githubUrl) && (
          <div className="flex flex-wrap items-center gap-5 pt-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live project (opens in a new tab)`}
                className="
                  inline-flex min-h-11 items-center gap-2
                  text-sm font-medium text-foreground
                  transition-colors
                  hover:text-[var(--projects-accent)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--projects-accent)]
                  motion-reduce:transition-none
                "
              >
                Live Project
                <ExternalLinkIcon />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                className="
                  inline-flex min-h-11 items-center gap-2
                  text-sm font-medium text-muted-foreground
                  transition-colors
                  hover:text-foreground
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[var(--projects-accent)]
                  motion-reduce:transition-none
                "
              >
                Source Code
                <ExternalLinkIcon />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Project visual */}
      <div
        className="
          relative mx-auto flex aspect-[16/10]
          w-full max-w-3xl items-center justify-center
          overflow-hidden rounded-2xl
          border border-border bg-card
          p-6 sm:p-10 lg:p-12
        "
      >
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-[radial-gradient(ellipse_at_center,var(--projects-glow),transparent_70%)]
          "
        />

        {/* Visual content */}
        <div className="relative z-10 w-full space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Project Overview
            </span>

            <span className="font-mono text-xs text-[var(--projects-accent)]">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--projects-accent)]">
              {category}
            </p>

            <h4 className="max-w-lg text-2xl font-semibold leading-tight tracking-tight text-card-foreground sm:text-4xl lg:text-5xl">
              {project.title}
            </h4>

            {project.tagline && (
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                {project.tagline}
              </p>
            )}
          </div>

          {/* Technology count */}
          {technologies.length > 0 && (
            <div className="flex items-center gap-2 border-t border-border pt-5">
              <span className="size-2 rounded-full bg-[var(--projects-accent)]" />

              <span className="font-mono text-xs text-muted-foreground">
                Built with {technologies.length} technologies
              </span>
            </div>
          )}

          {/* Live project action */}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live website (opens in a new tab)`}
              className="
                inline-flex min-h-11 items-center gap-2
                text-sm font-medium text-card-foreground
                transition-colors
                hover:text-[var(--projects-accent)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[var(--projects-accent)]
                motion-reduce:transition-none
              "
            >
              Explore Project
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
