"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SocialIcon } from "@/components/ui/social-icons";

export type ParallaxProject = {
  id: string;
  title: string;
  tagline: string | null;
  category: string | null;
  imageUrl: string | null;
  imageAlt: string;
  technologies: string[];
  liveUrl: string | null;
  githubUrl: string | null;
};

type Props = {
  projects: ParallaxProject[];
};

const FALLBACK_IMAGE = "/og-image.png";

function safeExternalUrl(value: string | null) {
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

function formatCategory(category: string | null) {
  if (!category) return "Selected Work";

  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function ProjectItem({
  project,
  index,
  total,
}: {
  project: ParallaxProject;
  index: number;
  total: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const [imageFailed, setImageFailed] = useState(false);

  const isReverse = index % 2 !== 0;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center start"],
  });

  const imageOpacity = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [50, 0]);

  const imageClipPath = useTransform(
    scrollYProgress,
    [0, 0.7],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
  );

  const contentY = useTransform(scrollYProgress, [0, 1], [35, 0]);

  const liveUrl = safeExternalUrl(project.liveUrl);
  const githubUrl = safeExternalUrl(project.githubUrl);

  // Use the fallback when the Sanity image is missing or fails to load.
  const imageSrc =
    !project.imageUrl || imageFailed ? FALLBACK_IMAGE : project.imageUrl;

  return (
    <article
      ref={sectionRef}
      className="grid min-h-[75svh] grid-cols-1 items-center gap-10 border-t border-border px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28"
    >
      {/* Project information */}
      <motion.div
        initial={{ y: 35 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`flex flex-col gap-7 ${isReverse ? "lg:order-2" : ""}`}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-[var(--projects-accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="h-px w-8 bg-border" />

          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {formatCategory(project.category)}
          </span>
        </div>

        <div className="space-y-5">
          <h3 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
            <span className="text-[var(--projects-accent)]">.</span>
          </h3>

          {project.tagline && (
            <p className="max-w-lg text-sm leading-8 text-muted-foreground sm:text-base">
              {project.tagline}
            </p>
          )}
        </div>

        {project.technologies.length > 0 && (
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Built with
            </p>

            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-border px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-[var(--projects-accent)] hover:text-foreground"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-6">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--projects-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--projects-accent)]"
            >
              Live Project
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--projects-accent)]"
            >
              <SocialIcon platform="github" height={16} aria-hidden="true" />
              Source Code
            </a>
          )}
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
      </motion.div>

      {/* Project image */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                opacity: imageOpacity,
                y: imageY,
                clipPath: imageClipPath,
              }
        }
        className={`relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-border bg-card ${
          isReverse ? "lg:order-1" : ""
        }`}
      >
        <Image
          src={imageSrc}
          alt={
            imageFailed || !project.imageUrl
              ? `${project.title} preview`
              : project.imageAlt
          }
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none"
          onError={() => {
            if (!imageFailed) {
              setImageFailed(true);
            }
          }}
          priority={index === 0}
        />
      </motion.div>
    </article>
  );
}

export function ParallaxScrollFeatureSection({ projects }: Props) {
  if (!projects.length) return null;

  return (
    <div>
      {projects.map((project, index) => (
        <ProjectItem
          key={project.id}
          project={project}
          index={index}
          total={projects.length}
        />
      ))}
    </div>
  );
}
