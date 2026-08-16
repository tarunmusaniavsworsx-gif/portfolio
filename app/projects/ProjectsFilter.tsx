"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/types/content/project";

export function ProjectsFilter({
  projects,
  industries,
}: {
  projects: Project[];
  industries: string[];
}) {
  const filters = ["All", ...industries];
  const [active, setActive] = useState<string>("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.industry === active);

  return (
    <>
      <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-border pb-6 md:mt-24">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            className={`text-[0.7rem] uppercase tracking-[0.22em] transition-opacity duration-500 ${
              active === f
                ? "opacity-100 underline underline-offset-8"
                : "opacity-45 hover:opacity-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-24 md:mt-24 md:grid-cols-12 md:gap-y-40">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={
                i % 2 === 0
                  ? "md:col-span-7"
                  : "md:col-span-5 md:col-start-8 md:mt-40"
              }
            >
              <ProjectCard
                project={project}
                index={i}
                ratio={i % 2 === 0 ? "aspect-[4/5] md:aspect-[4/3]" : "aspect-[4/5]"}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
