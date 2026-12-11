import type { TimelineItem } from "@/components/ui/timeline";

export const processItems: TimelineItem[] = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery & Understanding",
    description:
      "Every successful website starts with understanding the problem. I learn about your business, goals, audience, and what you want to achieve.",
    details: [
      "Understanding business goals",
      "Identifying target audiences",
      "Discussing requirements and challenges",
    ],
  },
  {
    id: "research",
    number: "02",
    title: "Research & Exploration",
    description:
      "I explore the industry, study competitors, research user expectations, and collect inspiration to find the right creative direction.",
    details: [
      "Competitor and industry research",
      "Finding design inspiration",
      "Collecting references and visual ideas",
    ],
  },
  {
    id: "planning",
    number: "03",
    title: "Strategy & Planning",
    description:
      "Before designing, I organize the information and plan how visitors will navigate the website and discover what matters.",
    details: [
      "Website structure and sitemap",
      "Content hierarchy",
      "User journeys and wireframes",
    ],
  },
  {
    id: "design",
    number: "04",
    title: "UI/UX Design",
    description:
      "I turn the strategy into a visual experience by exploring layouts, typography, colors, spacing, and meaningful interactions.",
    details: [
      "Moodboards and visual direction",
      "Typography and color systems",
      "Responsive interface design",
    ],
  },
  {
    id: "development",
    number: "05",
    title: "Development",
    description:
      "I bring the approved design to life with responsive layouts, reusable components, clean code, and carefully implemented interactions.",
    details: [
      "React and Next.js development",
      "TypeScript and Tailwind CSS",
      "CMS and interactive features",
    ],
  },
  {
    id: "testing",
    number: "06",
    title: "Testing & Refinement",
    description:
      "I review the website across devices and browsers, identify problems, and refine the experience before launch.",
    details: [
      "Responsive and browser testing",
      "Accessibility checks",
      "Performance and SEO improvements",
    ],
  },
  {
    id: "delivery",
    number: "07",
    title: "Launch & Delivery",
    description:
      "Once everything is ready, I prepare the final website for launch and make sure the essential details are in place.",
    details: [
      "Final quality checks",
      "Website deployment",
      "SEO setup and project handover",
    ],
  },
];
