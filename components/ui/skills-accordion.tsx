"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

// Skill data structure
export interface Skill {
  name: string;
  percentage?: number;
  color?: string;
}

// Category data structure
export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

// Component props
interface SkillsAccordionProps {
  categories: SkillCategory[];
}

export function SkillsAccordion({ categories }: SkillsAccordionProps) {
  // Only one category is open at a time; the first starts open.
  const [openCategory, setOpenCategory] = useState<string | null>(
    categories.length > 0 ? categories[0].id : null,
  );

  const toggleCategory = (id: string) => {
    setOpenCategory((current) => (current === id ? null : id));
  };

  return (
    <div className="w-full">
      {categories.map((category) => {
        const isOpen = openCategory === category.id;
        const contentId = `skills-content-${category.id}`;
        const buttonId = `skills-button-${category.id}`;

        return (
          <div
            key={category.id}
            className={`group border-b border-border transition-colors duration-500 ${
              isOpen ? "bg-background/10" : ""
            }`}
          >
            {/* Accordion Header */}
            <button
              type="button"
              id={buttonId}
              onClick={() => toggleCategory(category.id)}
              aria-expanded={isOpen}
              aria-controls={contentId}
              className="flex w-full cursor-pointer items-center justify-between gap-6 px-2 py-7 text-left hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:py-9 md:px-3 md:py-10"
            >
              {/* Category Number and Title */}
              <span className="flex min-w-0 items-center gap-8 sm:gap-12 md:gap-20">
                {/* Category Number */}
                <span
                  aria-hidden="true"
                  data-number={category.id}
                  className="decorative-number shrink-0 font-sans text-[52px] font-black leading-none tracking-tight text-muted-foreground/25 transition-colors duration-300 group-hover:text-muted-foreground/40 sm:text-[68px] md:text-[80px]"
                />

                {/* Category Title */}
                <span className="truncate font-sans text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand sm:text-2xl md:text-3xl">
                  {category.title}
                </span>
              </span>

              {/* Animated Arrow */}
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "rotate-90 border-brand bg-brand text-brand-foreground"
                    : "border-border group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground"
                }`}
              >
                <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
            </button>

            {/* Animated Content */}
            <div
              id={contentId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={`grid grid-cols-1 gap-10 px-4 pb-10 pt-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-12 sm:pb-12 md:grid-cols-2 md:gap-16 md:pl-48 md:pr-12 ${
                    isOpen ? "translate-y-0" : "-translate-y-2"
                  }`}
                >
                  {/* Category Description */}
                  <div className="max-w-lg">
                    <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                      {category.description}
                    </p>
                  </div>

                  {/* Skills List */}
                  <div>
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {"// CORE TOOLKIT"}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      {category.skills?.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between gap-4 border-b border-border/60 py-3 pr-4"
                        >
                          {/* Skill Name and Color Indicator */}
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{
                                backgroundColor:
                                  skill.color || "var(--primary)",
                              }}
                            />

                            <span className="truncate text-xs text-foreground sm:text-sm">
                              {skill.name}
                            </span>
                          </div>

                          {/* Skill Percentage */}
                          {skill.percentage !== undefined && (
                            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                              {skill.percentage}%
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
