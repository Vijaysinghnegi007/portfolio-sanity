import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";

import { ParallaxScrollFeatureSection } from "@/components/ui/parallax-scroll-feature-section";

import type { Project } from "./types";

async function ProjectsSection() {
  const { data } = await sanityFetch({
    query: PROJECTS_QUERY,
  });

  const projects = (data ?? []) as Project[];

  if (projects.length === 0) {
    return null;
  }

  const formattedProjects = projects.map((project) => ({
    id: project._id,
    title: project.title ?? "Untitled Project",
    tagline: project.tagline ?? null,
    category: project.category ?? null,

    imageUrl: project.coverImage?.url ?? null,
    imageAlt: project.coverImage?.alt ?? project.title ?? "Project preview",

    technologies:
      project.technologies
        ?.filter((technology) => Boolean(technology?._id && technology?.title))
        .map((technology) => technology!.title!) ?? [],

    liveUrl: project.liveUrl ?? null,
    githubUrl: project.githubUrl ?? null,
  }));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-background text-foreground"
    >
      {/* Section introduction */}
      <div className="mx-auto max-w-screen-2xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-32 lg:px-16 lg:pt-40">
        <div className="space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--projects-accent)]">
            Selected Work
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2
              id="projects-heading"
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl"
            >
              Featured Works
              <span className="text-[var(--projects-accent)]">.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
              A collection of projects focused on thoughtful design, modern
              technologies and meaningful digital experiences.
            </p>
          </div>
        </div>
      </div>

      {/* Sanity-powered parallax projects */}
      <ParallaxScrollFeatureSection projects={formattedProjects} />
    </section>
  );
}

export default ProjectsSection;
