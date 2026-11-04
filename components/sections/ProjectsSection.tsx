import { ArrowUpRight } from "lucide-react";
import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";

type Technology = {
  _id: string;
  title: string;
};

type Project = {
  _id: string;
  title: string;
  slug: string;
  tagline?: string | null;
  category?: string | null;
  technologies?: (Technology | null)[] | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
};

function ProjectLogo({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-500">
        {name}
      </span>
    </div>
  );
}

async function ProjectsSection() {
  const { data } = await sanityFetch({
    query: PROJECTS_QUERY,
  });

  const projects = (data ?? []) as Project[];

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      id="works"
      className="relative border-t border-white/10 bg-[#080808] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-6 sm:pt-24 lg:px-20">
        <header className="mb-12 sm:mb-16 lg:mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            03 / Portfolio
          </span>

          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
            Featured Works
          </h2>
        </header>
      </div>

      <div className="relative">
        {projects.map((project, index) => {
          // Remove null or incomplete technology references.
          const technologies =
            project.technologies?.filter(
              (technology): technology is Technology =>
                Boolean(technology?._id && technology?.title),
            ) ?? [];

          return (
            <article
              key={project._id}
              id={`project-${project.slug}`}
              style={{ zIndex: index + 1 }}
              className="group sticky top-0 grid min-h-screen grid-cols-1 content-center items-center gap-6 border-t border-white/10 bg-[#080808] px-5 py-16 sm:gap-8 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-20"
            >
              {/* Project information */}
              <div className="mx-auto w-full max-w-7xl space-y-5 lg:col-span-4">
                <ProjectLogo name={project.title} />

                {project.tagline && (
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {project.tagline}
                  </p>
                )}

                {/* Technologies */}
                {technologies.length > 0 && (
                  <ul className="space-y-2 font-mono text-sm text-zinc-400">
                    {technologies.map((technology) => (
                      <li
                        key={technology._id}
                        className="flex items-center gap-2 transition-colors duration-300 hover:text-white"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 transition-colors group-hover:bg-orange-500" />

                        <span>{technology.title}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.category && (
                  <p className="pt-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Category: {project.category}
                  </p>
                )}

                {/* GitHub link */}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-orange-500"
                  >
                    GitHub
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Project preview */}
              <div className="relative mx-auto flex min-h-64 w-full max-w-7xl items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 lg:col-span-8 lg:min-h-[55vh]">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live project`}
                    className="flex h-full min-h-64 w-full items-center justify-center"
                  >
                    <span className="flex items-center gap-2 font-mono text-sm text-zinc-400 transition-colors hover:text-orange-500">
                      Visit Live Project
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <span className="text-sm text-zinc-500">
                    Preview coming soon
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProjectsSection;
