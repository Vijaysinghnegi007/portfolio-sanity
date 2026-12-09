import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";

import type { Project } from "./types";
import ProjectsHorizontal from "./ProjectsHorizontal";

async function ProjectsSection() {
  const { data } = await sanityFetch({
    query: PROJECTS_QUERY,
  });

  const projects = (data ?? []) as Project[];

  if (projects.length === 0) {
    return null;
  }

  return <ProjectsHorizontal projects={projects} />;
}

export default ProjectsSection;
