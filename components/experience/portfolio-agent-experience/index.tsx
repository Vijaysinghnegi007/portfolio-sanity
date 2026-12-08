"use client";

import type { ReactNode } from "react";

import styles from "../portfolio-agent-experience.module.css";
import { ExperienceOverlay } from "./components/ExperienceOverlay";
import { usePortfolioExperience } from "./hooks/usePortfolioExperience";

type PortfolioAgentExperienceProps = {
  children: ReactNode;
};

export function PortfolioAgentExperience({
  children,
}: PortfolioAgentExperienceProps) {
  const {
    phase,
    progress,
    progressPercent,
    liveStatus,
    phaseIsActive,
    contentRef,
    skipButtonRef,
    skipExperience,
  } = usePortfolioExperience();

  return (
    <section className={styles.experience} data-phase={phase}>
      <div ref={contentRef} className={styles.content}>
        {children}
      </div>

      {phaseIsActive && (
        <ExperienceOverlay
          phase={phase}
          progress={progress}
          progressPercent={progressPercent}
          skipButtonRef={skipButtonRef}
          onSkip={skipExperience}
        />
      )}

      <p
        className={styles.screenReaderStatus}
        aria-live="polite"
        aria-atomic="true"
      >
        {liveStatus}
      </p>
    </section>
  );
}
