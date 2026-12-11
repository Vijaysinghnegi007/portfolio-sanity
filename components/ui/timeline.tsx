"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

export type TimelineItem = {
  id: string;
  number: string;
  title: string;
  description: string;
  details?: string[];
};

export type TimelineProps = {
  title?: string;
  description?: string;
  periodLabel?: string;
  imageUrl?: string;
  imageAlt?: string;
  items: TimelineItem[];
  accentColor?: string;
};

const DEFAULT_IMAGE =
  "https://cdn.21st.dev/assets/mirror/b0/b0c41784074f76ac5fb6b447da87780c901135841317a096241371f24bc13ddd.jpg";

type MilestoneProps = {
  item: TimelineItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  accentColor: string;
};

function Milestone({
  item,
  index,
  total,
  progress,
  accentColor,
}: MilestoneProps) {
  const isTop = index % 2 === 0;

  // Har milestone ka reveal uske scroll position par hota hai.
  const start = index / total;
  const end = (index + 1) / total;

  const reveal = useTransform(progress, [start, end], [0, 1]);

  const dotScale = useTransform(reveal, [0, 0.5, 1], [0.45, 0.8, 1]);

  const stemScale = useTransform(reveal, [0, 1], [0, 1]);

  const contentOpacity = useTransform(reveal, [0, 0.45, 1], [0, 0.2, 1]);

  const contentY = useTransform(reveal, [0, 1], [20, 0]);

  return (
    <div className="relative h-full w-[340px] shrink-0 sm:w-[380px] lg:w-[400px]">
      {/* Vertical connector */}
      <motion.div
        className={[
          "absolute left-1/2 w-px -translate-x-1/2",
          isTop
            ? "bottom-1/2 h-[calc(50%-14px)] origin-bottom"
            : "top-1/2 h-[calc(50%-14px)] origin-top",
        ].join(" ")}
        style={{
          backgroundColor: accentColor,
          scaleY: stemScale,
        }}
      />

      {/* Milestone dot */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-20 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-[5px] ring-background"
        style={{
          backgroundColor: accentColor,
          scale: dotScale,
        }}
      />

      {/* Milestone content */}
      <motion.div
        className={[
          "absolute left-0 w-full px-5",
          isTop ? "bottom-[calc(50%+22px)]" : "top-[calc(50%+22px)]",
        ].join(" ")}
        style={{
          opacity: contentOpacity,
          y: contentY,
        }}
      >
        <div
          className={["flex flex-col gap-3", isTop ? "pb-4" : "pt-4"].join(" ")}
        >
          <span
            className="font-mono text-xs tracking-[0.2em]"
            style={{ color: accentColor }}
          >
            STEP {item.number}
          </span>

          <h3 className="max-w-[320px] text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            {item.title}
          </h3>

          <p className="max-w-[330px] text-sm leading-7 text-muted-foreground">
            {item.description}
          </p>

          {item.details && (
            <ul className="mt-1 flex flex-col gap-2">
              {item.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                >
                  <span
                    className="mt-2 size-1 shrink-0 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  {detail}
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function Timeline({
  title = "My Process",
  description,
  periodLabel = "DISCOVERY TO DELIVERY",
  imageUrl = DEFAULT_IMAGE,
  imageAlt = "Creative workspace",
  items,
  accentColor = "var(--color-primary)",
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const [maxScroll, setMaxScroll] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Measure the actual horizontal travel distance.
  useEffect(() => {
    if (reducedMotion) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    const updateDimensions = () => {
      setMaxScroll(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);

    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, [reducedMotion, items.length]);

  // Horizontal movement follows the user's vertical scroll.
  const horizontalX = useTransform(
    scrollYProgress,
    (progress) => -progress * maxScroll,
  );

  // The central line fills as the timeline progresses.
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const sectionHeight = reducedMotion ? "h-auto" : "h-auto md:h-[450vh]";

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className={`relative w-full ${sectionHeight}`}
    >
      {/* Desktop pinned timeline */}
      {!reducedMotion && (
        <div className="sticky top-0 hidden h-screen w-full overflow-hidden md:block">
          <div className="mx-auto flex h-full max-w-[1600px] flex-col justify-center px-10 lg:px-16">
            {/* Section heading */}
            <div className="mb-10 max-w-3xl lg:mb-14">
              <p
                className="mb-5 font-mono text-xs uppercase tracking-[0.25em]"
                style={{ color: accentColor }}
              >
                {periodLabel}
              </p>

              <h2
                id="process-heading"
                className="mb-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
              >
                {title}
              </h2>

              {description && (
                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  {description}
                </p>
              )}
            </div>

            {/* Horizontal timeline viewport */}
            <div
              ref={viewportRef}
              className="relative h-[430px] w-full overflow-hidden"
            >
              <motion.div
                ref={trackRef}
                style={{ x: horizontalX }}
                className="relative flex h-full w-max items-center gap-[5vw] pr-[10vw]"
              >
                {/* Intro image */}
                <div className="relative h-[300px] w-[300px] shrink-0 overflow-hidden rounded-xl lg:h-[340px] lg:w-[340px]">
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    priority={false}
                    sizes="340px"
                    className="object-cover"
                    draggable={false}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="font-mono text-xs tracking-[0.2em] text-white/70">
                      THE JOURNEY
                    </p>

                    <p className="mt-2 text-2xl font-semibold">
                      Idea to experience.
                    </p>
                  </div>
                </div>

                {/* Timeline stages */}
                <div className="relative flex h-full items-center">
                  {/* Background horizontal line */}
                  <div
                    className="absolute left-[200px] right-[200px] top-1/2 h-px -translate-y-1/2"
                    style={{
                      backgroundColor: "var(--color-border)",
                    }}
                  />

                  {/* Animated horizontal line */}
                  <motion.div
                    className="absolute left-[200px] right-[200px] top-1/2 h-[2px] -translate-y-1/2 origin-left"
                    style={{
                      backgroundColor: accentColor,
                      scaleX: lineScale,
                    }}
                  />

                  {items.map((item, index) => (
                    <Milestone
                      key={item.id}
                      item={item}
                      index={index}
                      total={items.length}
                      progress={scrollYProgress}
                      accentColor={accentColor}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Bottom information */}
            <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
              <span className="font-mono text-xs tracking-widest text-muted-foreground">
                {periodLabel}
              </span>

              <span className="text-xs text-muted-foreground">
                Scroll to explore the process
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Mobile and reduced-motion layout */}
      <div className={reducedMotion ? "block" : "block py-20 md:hidden"}>
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-12">
            <p
              className="mb-4 font-mono text-xs uppercase tracking-[0.25em]"
              style={{ color: accentColor }}
            >
              {periodLabel}
            </p>

            <h2 className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              {title}
            </h2>

            {description && (
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {description}
              </p>
            )}
          </div>

          {/* Vertical timeline */}
          <ol className="relative ml-2 border-l border-border">
            {items.map((item) => (
              <li key={item.id} className="relative pb-12 pl-8 last:pb-0">
                <span
                  className="absolute -left-[6px] top-1 size-3 rounded-full ring-4 ring-background"
                  style={{ backgroundColor: accentColor }}
                />

                <p
                  className="mb-3 font-mono text-xs tracking-[0.2em]"
                  style={{ color: accentColor }}
                >
                  STEP {item.number}
                </p>

                <h3 className="mb-3 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>

                {item.details && (
                  <ul className="mt-4 space-y-2">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-xs leading-6 text-muted-foreground"
                      >
                        — {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
