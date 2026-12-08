import styles from "../../portfolio-agent-experience.module.css";

import { AGENTS } from "../constants";
import type { ProgressState } from "../types/experience.types";

import { AgentPointer } from "./AgentPointer";

type AgentWorkspaceProps = {
  progress: ProgressState;
  progressPercent: number;
};

export function AgentWorkspace({
  progress,
  progressPercent,
}: AgentWorkspaceProps) {
  return (
    <>
      <div className={styles.cursorLayer} aria-hidden="true">
        {AGENTS.map((agent) => (
          <AgentPointer key={agent.id} agent={agent} />
        ))}
      </div>

      <div className={styles.agentPanel}>
        <div className={styles.panelHeader}>
          <div className={styles.agentIdentity}>
            <span className={styles.statusLight} />
            <span>AGENT WORKSPACE</span>
          </div>

          <span className={styles.agentCount}>
            {String(AGENTS.length).padStart(2, "0")} AGENTS ONLINE
          </span>
        </div>

        <div className={styles.agentRoster}>
          {AGENTS.map((agent) => (
            <span
              className={styles.agentChip}
              key={agent.id}
              title={agent.task}
            >
              <span className={styles.agentDot} data-agent={agent.id} />

              {agent.name}
            </span>
          ))}
        </div>

        <div className={styles.progressHeading}>
          <span>{progress.label}</span>

          <span className={styles.progressCount}>
            {String(progress.current).padStart(2, "0")} /{" "}
            {String(progress.total).padStart(2, "0")}
          </span>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Portfolio construction progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progressPercent)}
        >
          <span
            style={{
              width: `${progressPercent}%`,
            }}
          />
        </div>
      </div>
    </>
  );
}
