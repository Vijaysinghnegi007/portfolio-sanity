import type { Credential } from "./types";

export const credentials: Credential[] = [
  {
    id: "employee-quarter",
    title: "Employee of the Quarter",
    issuer: "Axel Web Technologies",
    category: "achievement",
    description: "Recognized for professional contribution and performance.",
    image: "/credentials/employee-quarter.webp",
    variant: "featured",
  },
  {
    id: "claude-ai-fluency",
    title: "Claude AI Fluency",
    issuer: "Anthropic",
    category: "certification",
    description:
      "Learning about AI fluency and effective human-AI collaboration.",
    image: "/credentials/claude-ai-fluency.webp",
    variant: "standard",
  },
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    category: "certification",
    description: "An introduction to Claude and its capabilities.",
    image: "/credentials/claude-101.webp",
    variant: "standard",
  },
  {
    id: "openai-badge",
    title: "OpenAI Learning Badge",
    issuer: "OpenAI",
    category: "badge",
    description: "A learning achievement from OpenAI.",
    image: "/credentials/openai-badge.webp",
    variant: "compact",
  },
];
