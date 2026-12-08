import type { RefObject } from "react";

import styles from "../../portfolio-agent-experience.module.css";

import type { ExperiencePhase, ProgressState } from "../types/experience.types";

import { LoadingScreen } from "./LoadingScreen";
import { AgentWorkspace } from "./AgentWorkspace";
import { ReturningPanel } from "./ReturningPanel";

type ExperienceOverlayProps = {
  phase: ExperiencePhase;
  progress: ProgressState;
  progressPercent: number;
  skipButtonRef: RefObject<HTMLButtonElement | null>;
  onSkip: () => void;
};

export function ExperienceOverlay({
  phase,
  progress,
  progressPercent,
  skipButtonRef,
  onSkip,
}: ExperienceOverlayProps) {
  return (
    <div
      className={styles.overlay}
      role="region"
      aria-label="Portfolio construction animation"
    >
      <LoadingScreen visible={phase === "loading"} />

      {phase === "building" && (
        <AgentWorkspace progress={progress} progressPercent={progressPercent} />
      )}

      {phase === "returning" && <ReturningPanel />}

      {(phase === "loading" || phase === "building") && (
        <button
          ref={skipButtonRef}
          className={styles.skipButton}
          type="button"
          onClick={onSkip}
        >
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      )}
    </div>
  );
}
