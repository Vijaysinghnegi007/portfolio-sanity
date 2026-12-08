"use client";

import { useEffect, useRef, useState } from "react";

import { INITIAL_PROGRESS, SCROLL_KEYS } from "../constants";

import type { ExperiencePhase, ProgressState } from "../types/experience.types";

export function usePortfolioExperience() {
  const [phase, setPhase] = useState<ExperiencePhase>("ready");

  const [progress, setProgress] = useState<ProgressState>(INITIAL_PROGRESS);

  const contentRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const skipRef = useRef<() => void>(() => undefined);

  const phaseIsActive =
    phase === "loading" || phase === "building" || phase === "returning";

  // Manage the complete animation lifecycle.
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (motionPreference.matches) return;

    // Capture the element so cleanup uses the same DOM reference.
    const contentElement = contentRef.current;

    let cancelled = false;
    let finishing = false;
    let focusMovedIntoContent = false;

    let waitTimer: number | null = null;
    let finishTimer: number | null = null;

    let pendingResolve: (() => void) | null = null;

    // Reusable asynchronous delay.
    const wait = (duration: number) =>
      new Promise<void>((resolve) => {
        pendingResolve = resolve;

        waitTimer = window.setTimeout(() => {
          waitTimer = null;
          pendingResolve = null;
          resolve();
        }, duration);
      });

    // Complete the experience and restore the portfolio.
    const finishExperience = () => {
      if (cancelled || finishing) return;

      finishing = true;

      if (waitTimer !== null) {
        window.clearTimeout(waitTimer);
        waitTimer = null;
      }

      const resumeTimeline = pendingResolve;
      pendingResolve = null;
      resumeTimeline?.();

      contentElement
        ?.querySelectorAll<HTMLElement>("[data-build-section]")
        .forEach((section) => {
          section.dataset.buildState = "done";
        });

      setProgress((current) => ({
        current: current.total,
        total: current.total,
        label: "Portfolio assembled",
      }));

      setPhase("returning");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      finishTimer = window.setTimeout(() => {
        if (cancelled) return;

        setPhase("complete");

        if (!focusMovedIntoContent) {
          window.requestAnimationFrame(() => {
            contentRef.current
              ?.querySelector<HTMLElement>("main")
              ?.focus({ preventScroll: true });
          });
        }
      }, 900);
    };

    skipRef.current = finishExperience;

    // Interrupt the animation when visitors scroll.
    const interruptWithScroll = (event: Event) => {
      event.preventDefault();
      finishExperience();
    };

    // Handle keyboard interactions.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finishExperience();
        return;
      }

      if (SCROLL_KEYS.has(event.key)) {
        event.preventDefault();
        finishExperience();
        return;
      }

      // Preserve native keyboard activation of the Skip button.
      if (event.key === " " && event.target instanceof HTMLButtonElement) {
        return;
      }

      if (event.key === " ") {
        event.preventDefault();
        finishExperience();
      }
    };

    // Allow keyboard users to move directly into portfolio content.
    const handleContentFocus = (event: FocusEvent) => {
      if (
        event.target instanceof Node &&
        contentRef.current?.contains(event.target)
      ) {
        focusMovedIntoContent = true;
        finishExperience();
      }
    };

    // Respect changes to motion preferences while the animation runs.
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) finishExperience();
    };

    window.addEventListener("wheel", interruptWithScroll, {
      passive: false,
    });

    window.addEventListener("touchmove", interruptWithScroll, {
      passive: false,
    });

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("focusin", handleContentFocus);

    motionPreference.addEventListener("change", handleMotionPreference);

    // Main animation sequence.
    const runExperience = async () => {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });

      setPhase("loading");

      await wait(1_150);

      if (cancelled || finishing) return;

      const content = contentRef.current;

      const sections = Array.from(
        content?.querySelectorAll<HTMLElement>("[data-build-section]") ?? [],
      ).filter((section) => Boolean(section.textContent?.trim()));

      if (sections.length === 0) {
        finishExperience();
        return;
      }

      setProgress({
        current: 0,
        total: sections.length,
        label: "Mapping the page structure",
      });

      // Prepare real portfolio elements for the construction animation.
      sections.forEach((section) => {
        section.dataset.buildState = "pending";

        const guideContainer = section.querySelector<HTMLElement>(
          ".container, [class*='max-w-']",
        );

        if (guideContainer) {
          const sectionRect = section.getBoundingClientRect();
          const guideRect = guideContainer.getBoundingClientRect();

          section.style.setProperty(
            "--agent-guide-left",
            `${guideRect.left - sectionRect.left}px`,
          );

          section.style.setProperty(
            "--agent-guide-width",
            `${guideRect.width}px`,
          );

          section.style.setProperty("--agent-guide-transform", "none");
        }

        const targets = section.querySelectorAll<HTMLElement>(
          "h1, h2, h3, p, a, button, img, li, blockquote, [role='button']",
        );

        targets.forEach((target, index) => {
          target.dataset.agentElement = "true";

          target.style.setProperty(
            "--agent-order",
            String(Math.min(index, 10)),
          );
        });
      });

      setPhase("building");

      // Build each portfolio section sequentially.
      for (const [index, section] of sections.entries()) {
        if (cancelled || finishing) return;

        section.dataset.buildState = "active";

        setProgress({
          current: index + 1,
          total: sections.length,
          label:
            section.dataset.buildLabel ??
            `Section ${index + 1} of ${sections.length}`,
        });

        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        await wait(1_250);

        if (cancelled || finishing) return;

        section.dataset.buildState = "done";
      }

      // Move to the actual document end before returning to the top.
      if (cancelled || finishing) return;

      setProgress({
        current: sections.length,
        total: sections.length,
        label: "Final alignment and quality check",
      });

      window.scrollTo({
        top: Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        ),
        behavior: "smooth",
      });

      await wait(850);

      if (cancelled || finishing) return;

      finishExperience();
    };

    const frameId = window.requestAnimationFrame(() => {
      void runExperience();
    });

    // Clean up everything when the component unmounts.
    return () => {
      cancelled = true;

      window.cancelAnimationFrame(frameId);

      if (waitTimer !== null) {
        window.clearTimeout(waitTimer);
      }

      if (finishTimer !== null) {
        window.clearTimeout(finishTimer);
      }

      window.removeEventListener("wheel", interruptWithScroll);
      window.removeEventListener("touchmove", interruptWithScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("focusin", handleContentFocus);

      motionPreference.removeEventListener("change", handleMotionPreference);

      skipRef.current = () => undefined;

      // Remove temporary animation metadata.
      contentElement
        ?.querySelectorAll<HTMLElement>("[data-build-section]")
        .forEach((section) => {
          delete section.dataset.buildState;

          section.style.removeProperty("--agent-guide-left");
          section.style.removeProperty("--agent-guide-width");
          section.style.removeProperty("--agent-guide-transform");

          section
            .querySelectorAll<HTMLElement>("[data-agent-element]")
            .forEach((target) => {
              delete target.dataset.agentElement;
              target.style.removeProperty("--agent-order");
            });
        });
    };
  }, []);

  // Move focus to the Skip button while the animation is running.
  useEffect(() => {
    if (phase === "loading" || phase === "building") {
      skipButtonRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [phase]);

  const progressPercent =
    progress.total > 0 ? (progress.current / progress.total) * 100 : 0;

  const liveStatus =
    phase === "loading"
      ? "Preparing the portfolio experience."
      : phase === "building"
        ? `Building ${progress.current} of ${progress.total}: ${progress.label}.`
        : phase === "returning"
          ? "The portfolio is assembled. Returning to the top."
          : "";

  return {
    phase,
    progress,
    progressPercent,
    liveStatus,
    phaseIsActive,
    contentRef,
    skipButtonRef,
    skipExperience: () => skipRef.current(),
  };
}
