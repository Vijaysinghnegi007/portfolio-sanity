import type { Agent, ProgressState } from "./types/experience.types";

export const AGENTS: Agent[] = [
  {
    id: "layout",
    name: "Layout",
    task: "Drawing section boundaries and container guides",
    color: "var(--agent-layout)",
    x: "12%",
    y: "24%",
    delay: "0s",
  },
  {
    id: "copy",
    name: "Copy",
    task: "Revealing headings and written content",
    color: "var(--agent-copy)",
    x: "38%",
    y: "19%",
    delay: "-1.2s",
  },
  {
    id: "design",
    name: "Design",
    task: "Applying the visual system and accents",
    color: "var(--agent-design)",
    x: "72%",
    y: "26%",
    delay: "-2.4s",
  },
  {
    id: "components",
    name: "Components",
    task: "Assembling cards, links, and interface elements",
    color: "var(--agent-components)",
    x: "23%",
    y: "62%",
    delay: "-3.1s",
  },
  {
    id: "motion",
    name: "Motion",
    task: "Adding transitions and interaction details",
    color: "var(--agent-motion)",
    x: "62%",
    y: "58%",
    delay: "-4.3s",
  },
  {
    id: "quality",
    name: "Quality",
    task: "Checking spacing, contrast, and consistency",
    color: "var(--agent-quality)",
    x: "84%",
    y: "70%",
    delay: "-5.1s",
  },
];

export const INITIAL_PROGRESS: ProgressState = {
  current: 0,
  total: AGENTS.length,
  label: "Preparing the canvas",
};

export const SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);
