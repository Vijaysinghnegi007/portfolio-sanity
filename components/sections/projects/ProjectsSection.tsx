import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";
import { SITE_URL } from "@/lib/site";

import type { Project } from "./types";
import ProjectsHorizontalScroll from "./ProjectsHorizontalScroll";

const KNOWN_DEAD_URLS = [
  "github.com/vijaysinghnegi007/axel-web",
  "github.com/vijaysinghnegi007/lsm",
  "github.com/magicuidesign/magicui/tree/feat/swap-button",
  "portfolio-sanity-beta.vercel.app",
];

function normalizeUrl(value?: string | null) {
  if (!value) return value ?? null;

  try {
    const url = new URL(value);
    const normalized = `${url.hostname}${url.pathname}`.toLowerCase();

    if (
      url.hostname.toLowerCase() ===
      "https://portfolio.vijaysinghnegi672.workers.dev/"
    ) {
      return SITE_URL;
    }

    if (
      KNOWN_DEAD_URLS.some(
        (deadUrl) => normalized === deadUrl || normalized === `${deadUrl}/`,
      )
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function isPlaceholderUrl(value?: string | null) {
  if (!value) return false;

  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const pathname = url.pathname.toLowerCase();

    if (hostname === "example.com" || hostname.endsWith(".example.com")) {
      return true;
    }

    if (hostname === "github.com" && pathname.startsWith("/johndoe")) {
      return true;
    }

    return false;
  } catch {
    return true;
  }
}

function sanitizeTagline(tagline?: string | null) {
  if (!tagline) return tagline;

  const cleaned = tagline
    .replace(/\bHIPAA[-\s]compliant\s*/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return null;

  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export default async function ProjectsSection() {
  const { data } = await sanityFetch({
    query: PROJECTS_QUERY,
  });

  const projects = ((data ?? []) as Project[])
    .filter(
      (project) =>
        !isPlaceholderUrl(project.liveUrl) &&
        !isPlaceholderUrl(project.githubUrl),
    )
    .map((project) => ({
      ...project,
      tagline: sanitizeTagline(project.tagline),
      liveUrl: normalizeUrl(project.liveUrl),
      githubUrl: normalizeUrl(project.githubUrl),
    }));

  if (!projects.length) {
    return null;
  }

  return <ProjectsHorizontalScroll projects={projects} />;
}
