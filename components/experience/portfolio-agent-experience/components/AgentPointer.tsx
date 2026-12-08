import styles from "../../portfolio-agent-experience.module.css";

import type { Agent, AgentCursorStyle } from "../types/experience.types";

export function AgentPointer({ agent }: { agent: Agent }) {
  const cursorStyle: AgentCursorStyle = {
    "--agent-color": agent.color,
    "--agent-x": agent.x,
    "--agent-y": agent.y,
    "--agent-delay": agent.delay,
  };

  return (
    <div
      className={styles.cursor}
      data-agent={agent.id}
      style={cursorStyle}
      title={`${agent.name}: ${agent.task}`}
    >
      <svg
        aria-hidden="true"
        className={styles.pointerIcon}
        viewBox="0 0 24 28"
        fill="none"
      >
        <path
          d="M3 2.5L20.5 17.2L12.8 18.2L9.4 25.3L3 2.5Z"
          fill="var(--agent-color)"
          stroke="white"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>

      <span className={styles.cursorLabel}>{agent.name}</span>

      {agent.id === "design" && (
        <span className={styles.palettePreview} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  );
}
