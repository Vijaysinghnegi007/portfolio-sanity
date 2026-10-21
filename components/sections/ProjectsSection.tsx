"use client";

import { ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  name: string;
  services: string[];
  year: string;
  image: string;
  imageAlt: string;
  symbol?: "afterpay" | "ghost";
};

const projects: Project[] = [
  {
    id: "01",
    name: "afterpay",
    services: ["Branding", "Website", "Marketing", "SEO Optimization"],
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Fashion editorial portrait against a blue background",
    symbol: "afterpay",
  },
  {
    id: "02",
    name: "Razorpay",
    services: ["Branding", "Website"],
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Minimal luxury fragrance photography",
  },
  {
    id: "03",
    name: "ghost",
    services: [
      "Branding",
      "Website",
      "AI Automation",
      "SEO Optimization",
      "Development",
    ],
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Athlete running in a dynamic sports campaign",
    symbol: "ghost",
  },
  {
    id: "04",
    name: "attentive",
    services: ["Website", "SEO Optimization", "Marketing"],
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Athlete in a sports editorial campaign",
  },
];

function ProjectLogo({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-2">
      {project.symbol === "ghost" && (
        <span className="h-2.5 w-2.5 rounded-full border-2 border-current transition-all duration-300 group-hover:scale-125 group-hover:text-orange-500" />
      )}

      <span className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-500">
        {project.name}
      </span>

      {project.symbol === "afterpay" && (
        <span className="text-xl font-bold text-orange-500 transition-transform duration-500 group-hover:rotate-180">
          ⇄
        </span>
      )}
    </div>
  );
}

function ProjectsSection() {
  return (
    <section
      id="works"
      className="relative border-t border-white/10 bg-[#080808] text-white"
    >
      {/* Section heading */}
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-6 sm:pt-24 lg:px-20">
        <header className="mb-12 sm:mb-16 lg:mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            03 / Portfolio
          </span>

          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
            Featured Works
          </h2>
        </header>
      </div>

      {/* Stacking project cards */}
      <div className="relative">
        {projects.map((project, index) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            style={{ zIndex: index + 1 }}
            className="group sticky top-0 grid min-h-screen grid-cols-1 content-center items-center gap-6 border-t border-white/10 bg-[#080808] px-5 py-16 sm:gap-8 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-20"
          >
            {/* Project details */}
            <div className="mx-auto w-full max-w-7xl space-y-5 lg:col-span-4">
              <ProjectLogo project={project} />

              <ul className="space-y-2 font-mono text-sm text-zinc-400">
                {project.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-2 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 transition-colors group-hover:bg-orange-500" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Year: {project.year}
              </p>
            </div>

            {/* Project image */}
            <a
              href={`#project-${project.id}`}
              aria-label={`View ${project.name} project`}
              className="relative mx-auto block w-full max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all duration-500 hover:border-orange-500/40 hover:shadow-[0_20px_40px_-15px_rgba(255,84,30,0.25)] lg:col-span-8"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-cover contrast-105 transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-105 sm:h-80 lg:h-[55vh]"
              />

              <span className="absolute right-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight size={20} />
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
export default ProjectsSection;
