import type { CSSProperties } from "react";

export type ExperiencePhase =
  | "ready"
  | "loading"
  | "building"
  | "returning"
  | "complete";

export type ProgressState = {
  current: number;
  total: number;
  label: string;
};

export type Agent = {
  id: string;
  name: string;
  task: string;
  color: string;
  x: string;
  y: string;
  delay: string;
};

export type AgentCursorStyle = CSSProperties & {
  "--agent-color": string;
  "--agent-x": string;
  "--agent-y": string;
  "--agent-delay": string;
};
