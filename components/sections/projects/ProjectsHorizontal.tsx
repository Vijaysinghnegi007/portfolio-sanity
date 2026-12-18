"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import type { Project } from "./types";
import ProjectCard from "./ProjectCard";

type ProjectsHorizontalProps = {
  projects: Project[];
};

function ProjectsHorizontal({ projects }: ProjectsHorizontalProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [distance, setDistance] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // Server aur client ka initial render same rakhne ke liye.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only hydration guard
    setHasMounted(true);
  }, []);

  // Reduced-motion preference ko hydration ke baad apply karenge.
  const isReducedMotion = hasMounted && shouldReduceMotion === true;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, (progress) => -progress * distance);

  useLayoutEffect(() => {
    if (isReducedMotion) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    const measure = () => {
      const nextDistance = Math.max(
        0,
        track.scrollWidth - viewport.clientWidth,
      );

      setDistance((previousDistance) =>
        Math.abs(previousDistance - nextDistance) > 1
          ? nextDistance
          : previousDistance,
      );
    };

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, [isReducedMotion, projects.length]);

  // Reduced-motion users ke liye normal vertical document flow.
  if (isReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="projects"
        aria-labelledby="projects-heading"
        className="relative bg-background text-foreground"
      >
        <div className="mx-auto max-w-screen-2xl px-5 pb-12 pt-24 sm:px-8 sm:pt-32 lg:px-16">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--projects-accent)]">
            Selected Work
          </p>

          <h2
            id="projects-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl"
          >
            Featured Works
            <span className="text-[var(--projects-accent)]">.</span>
          </h2>
        </div>

        {projects.map((project, index) => (
          <ProjectCard
            key={project._id}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-background text-foreground"
      style={{
        height: `calc(100svh + ${distance}px)`,
      }}
    >
      <div ref={viewportRef} className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex h-full w-max will-change-transform"
        >
          {/* Intro panel */}
          <div className="relative flex h-full w-[88vw] shrink-0 flex-col justify-center gap-7 px-6 sm:w-[70vw] sm:px-12 lg:w-[min(70vw,900px)] lg:px-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--projects-accent)]">
              03 — Selected Work
            </p>

            <h2
              id="projects-heading"
              className="max-w-4xl text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl lg:text-[clamp(5rem,10vw,10rem)]"
            >
              Featured
              <br />
              <span className="text-[var(--projects-accent)]">Works.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
              A collection of digital experiences built with thoughtful design,
              modern technologies and attention to detail.
            </p>

            <div className="mt-4 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <span>Scroll to explore</span>
              <span
                aria-hidden="true"
                className="text-xl text-[var(--projects-accent)]"
              >
                →
              </span>
            </div>
          </div>

          {/* Project panels */}
          {projects.map((project, index) => (
            <div
              key={project._id}
              className="h-full w-[92vw] shrink-0 lg:w-[min(94vw,1440px)]"
            >
              <ProjectCard
                project={project}
                index={index}
                total={projects.length}
              />
            </div>
          ))}

          {/* Outro panel */}
          <div className="flex h-full w-[88vw] shrink-0 items-center justify-center px-6 sm:w-[60vw] sm:px-12">
            <a
              href="https://github.com/Vijaysinghnegi007"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full max-w-xl flex-col gap-6 rounded-3xl border border-border bg-card/40 p-8 transition-colors hover:border-[var(--projects-accent)] sm:p-12"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                More on GitHub
              </span>

              <span className="text-5xl font-bold leading-none tracking-tight sm:text-6xl lg:text-7xl">
                Explore
                <br />
                <span className="text-[var(--projects-accent)]">More.</span>
              </span>

              <span className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                View GitHub profile
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Scroll progress */}
        <div
          aria-hidden="true"
          className="absolute bottom-7 left-5 right-5 z-20 h-px bg-border sm:left-8 sm:right-8 lg:left-16 lg:right-16"
        >
          <motion.div
            className="h-full origin-left bg-[var(--projects-accent)]"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}

export default ProjectsHorizontal;
