"use client";

import type { CSSProperties } from "react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import type { Project } from "./types";
import ProjectCard from "./ProjectCard";

type ProjectsHorizontalScrollProps = {
  projects: Project[];
};

export default function ProjectsHorizontalScroll({
  projects,
}: ProjectsHorizontalScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Intro panel +   project panel one by one + outro panel.
  const slideCount = projects.length + 2;
  const slideWidth = `${100 / slideCount}%`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // The track is `slideCount * 100%` wide, so this percentage translates it
  // by exactly `slideCount - 1` viewport widths.
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${((slideCount - 1) / slideCount) * 100}%`],
  );
  const progressHeight = useTransform(scrollYProgress, [1], ["4px"]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative w-full  max-lg:h-auto!"
      style={
        {
          height: `${slideCount * 100}svh`,
        } as CSSProperties
      }
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-transparent max-lg:static! max-lg:h-auto! max-lg:overflow-visible!">
        <motion.div
          className="flex h-full max-lg:h-auto! max-lg:w-full! max-lg:flex-col! max-lg:transform-none! will-change-transform"
          style={{
            x,
            width: `${slideCount * 100}%`,
          }}
        >
          {/* Intro panel */}
          <div
            className="flex h-full shrink-0 items-center max-lg:h-auto! max-lg:w-full!"
            style={{ width: slideWidth }}
          >
            <div className="flex w-full  flex-col justify-center px-5 py-20 sm:px-8 lg:px-12 lg:py-16 xl:px-20">
              <div className="mb-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="eyebrow-line h-0.5 w-10 rounded-full"
                />
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-strong">
                  Selected Work
                </p>
              </div>

              <h2 id="projects-heading" className="heading-2 max-w-5xl">
                Featured
                <br />
                <span className="text-brand">Work.</span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                A collection of digital experiences built with thoughtful
                design, modern technologies and attention to detail.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <span className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-10 bg-brand" />
                  Scroll to explore
                  <span
                    aria-hidden="true"
                    className="hidden text-base leading-none text-brand lg:inline"
                  >
                    →
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-base leading-none text-brand lg:hidden"
                  >
                    ↓
                  </span>
                </span>

                <span className="tabular-nums">
                  {String(projects.length).padStart(2, "0")} Projects
                </span>
              </div>
            </div>
          </div>

          {/* Project panels */}
          {projects.map((project, index) => (
            <div
              key={project._id}
              className="h-full shrink-0 max-lg:h-auto! max-lg:w-full!"
              style={{ width: slideWidth }}
            >
              <ProjectCard
                project={project}
                index={index}
                total={projects.length}
              />
            </div>
          ))}

          {/* Outro panel */}
          <div
            className="flex h-full shrink-0 items-center max-lg:h-auto! max-lg:w-full!"
            style={{ width: slideWidth }}
          >
            <div className="mx-auto w-full max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-16 xl:px-20">
              <a
                href="https://github.com/Vijaysinghnegi007"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full max-w-lg flex-col gap-6 rounded-3xl border border-border bg-card/40 p-8 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-12"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  More on GitHub
                </span>

                <span className="text-5xl font-bold leading-none tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  Explore
                  <br />
                  <span className="text-brand">More.</span>
                </span>

                <span className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  View GitHub profile
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Scroll progress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 bottom-7 z-30 h-px bg-border max-lg:hidden sm:inset-x-8 lg:inset-x-12 xl:inset-x-20"
        >
          <motion.div
            className="h-full origin-left bg-brand "
            style={{ scaleX: scrollYProgress, height: progressHeight }}
          />
        </div>
      </div>
    </section>
  );
}
