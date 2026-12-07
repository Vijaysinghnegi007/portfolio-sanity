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
          className="rounded-full border border-border bg-card/50 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-[var(--projects-accent)] hover:text-foreground"
        >
          {technology.title}
        </li>
      ))}
    </ul>
  );
}

function ProjectVisual({
  project,
  index,
  total,
  category,
  technologies,
  liveUrl,
}: {
  project: Project;
  index: number;
  total: number;
  category: string;
  technologies: Technology[];
  liveUrl: string | null;
}) {
  return (
    <div
      className="
        group/visual relative isolate flex aspect-[16/11]
        w-full items-center justify-center overflow-hidden
        rounded-2xl border border-border bg-card
        p-5 sm:p-8 lg:p-10
      "
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_50%_45%,var(--projects-glow),transparent_70%)]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-20 -top-20
          size-64 rounded-full border border-border/70
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-32 -left-20
          size-80 rounded-full border border-border/70
        "
      />

      {/* Main visual */}
      <div
        className="
          relative z-10 w-full max-w-xl
          rounded-xl border border-border
          bg-background/90 p-5 shadow-2xl
          backdrop-blur-xl sm:p-7
        "
      >
        {/* Browser-style header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[var(--projects-accent)]" />
            <span className="size-2 rounded-full bg-muted-foreground/40" />
            <span className="size-2 rounded-full bg-muted-foreground/20" />
          </div>

          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Project / {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Project identity */}
        <div className="space-y-5 py-7">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--projects-accent)]">
              {category}
            </p>

            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-foreground">
                Technology Stack
              </span>

              <span className="font-mono text-xs text-muted-foreground">
                {String(technologies.length).padStart(2, "0")} Tools
              </span>
            </div>
          </div>

          {/* Technology visualization */}
          <div className="grid grid-cols-2 gap-3">
            {technologies.length > 0 ? (
              technologies.slice(0, 4).map((technology, techIndex) => (
                <div
                  key={technology._id}
                  className="
                    flex min-h-16 items-center gap-3
                    rounded-lg border border-border
                    bg-card/70 p-3
                    transition-colors
                    group-hover/visual:border-[var(--projects-accent)]/40
                  "
                >
                  <span className="font-mono text-xs text-[var(--projects-accent)]">
                    0{techIndex + 1}
                  </span>

                  <span className="truncate text-xs font-medium text-foreground">
                    {technology.title}
                  </span>
                </div>
              ))
            ) : (
              <div className="col-span-2 rounded-lg border border-dashed border-border p-5 text-center text-xs text-muted-foreground">
                Technology details coming soon
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Selected Work
          </span>

          <span className="font-mono text-xs text-muted-foreground">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Bottom action */}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title ?? "project"} live website`}
          className="
            absolute bottom-4 right-4 z-20
            inline-flex min-h-10 items-center gap-2
            rounded-full border border-border
            bg-background px-4 py-2
            text-xs font-medium text-foreground
            transition-colors hover:border-[var(--projects-accent)]
            hover:text-[var(--projects-accent)]
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-[var(--projects-accent)]
          "
        >
          Explore
          <ExternalLinkIcon />
        </a>
      )}
    </div>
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

  const slug = project.slug?.current;

  return (
    <article
      id={slug ? `project-${slug}` : undefined}
      className="
        group relative grid grid-cols-1 items-center
        gap-10 border-t border-border
        bg-background px-5 py-16
        sm:px-8 sm:py-20
        lg:sticky lg:top-0 lg:min-h-screen
        lg:grid-cols-[0.85fr_1.15fr]
        lg:gap-16 lg:px-16
        xl:px-20
      "
      style={{ zIndex: index + 1 }}
    >
      {/* Left: Project information */}
      <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-7">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-[var(--projects-accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="h-px w-8 bg-border" />

          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {category}
          </span>
        </div>

        <div className="space-y-5">
          <h3 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {title}
            <span className="text-[var(--projects-accent)]">.</span>
          </h3>

          {project.tagline && (
            <p className="max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
              {project.tagline}
            </p>
          )}
        </div>

        <div className="h-px w-full bg-border" />

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Built with
          </p>

          <TechnologyList technologies={technologies} />
        </div>

        {/* Actions */}
        {(liveUrl || githubUrl) && (
          <div className="flex flex-wrap items-center gap-6 pt-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title} live project (opens in a new tab)`}
                className="
                  inline-flex min-h-11 items-center gap-2
                  text-sm font-medium text-foreground
                  transition-colors hover:text-[var(--projects-accent)]
                  focus-visible:outline-2 focus-visible:outline-offset-4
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
                aria-label={`View ${title} source code on GitHub`}
                className="
                  inline-flex min-h-11 items-center gap-2
                  text-sm font-medium text-muted-foreground
                  transition-colors hover:text-foreground
                  focus-visible:outline-2 focus-visible:outline-offset-4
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

      {/* Right: Project visual */}
      <div className="mx-auto w-full max-w-3xl">
        <ProjectVisual
          project={project}
          index={index}
          total={total}
          category={category}
          technologies={technologies}
          liveUrl={liveUrl}
        />
      </div>
    </article>
  );
}

export default ProjectCard;
