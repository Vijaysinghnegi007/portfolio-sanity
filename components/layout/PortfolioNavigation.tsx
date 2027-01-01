"use client";

import {
  House,
  UserRound,
  Code2,
  FolderKanban,
  Briefcase,
  Mail,
} from "lucide-react";

import { FloatingDock } from "@/components/layout/floating-dock";

const navigationItems = [
  {
    title: "Home",
    href: "#top",
    icon: <House className="h-full w-full" />,
  },
  {
    title: "About",
    href: "#about",
    icon: <UserRound className="h-full w-full" />,
  },
  {
    title: "Skills",
    href: "#skills",
    icon: <Code2 className="h-full w-full" />,
  },
  {
    title: "Projects",
    href: "#projects",
    icon: <FolderKanban className="h-full w-full" />,
  },
  {
    title: "Hire me",
    href: "#contact",
    icon: <Briefcase className="h-full w-full" />,
  },
  {
    title: "Contact",
    href: "#contact",
    icon: <Mail className="h-full w-full" />,
  },
];

export default function PortfolioNavigation() {
  return (
    <FloatingDock
      items={navigationItems}
      desktopClassName="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-border shadow-xl"
      mobileClassName="fixed bottom-6 right-6 z-50"
    />
  );
}
