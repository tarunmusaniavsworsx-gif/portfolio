import Link from "next/link";
import type { Project } from "@/types/content/project";

function completionYear(completionDate: string): string {
  const parsed = new Date(completionDate);
  return Number.isNaN(parsed.getTime()) ? completionDate : String(parsed.getFullYear());
}

export function ProjectCard({
  project,
  index,
  ratio = "aspect-[4/5] md:aspect-[4/3]",
}: {
  project: Project;
  index?: number;
  ratio?: string;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative overflow-hidden bg-secondary">
        <img
          src={project.thumbnailUrl}
          alt={`${project.name} — ${project.industry} project for ${project.clientName}`}
          width={1400}
          height={1000}
          loading="lazy"
          className={`${ratio} w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]`}
        />
        <div className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors duration-700 group-hover:bg-foreground/15" />
        <span className="pointer-events-none absolute bottom-0 left-0 right-0 flex translate-y-3 items-center justify-between px-5 pb-5 text-[0.625rem] uppercase tracking-[0.24em] text-background opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
          <span>{project.clientName}</span>
          <span>View →</span>
        </span>
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-6 border-t border-border pt-5">
        <h3 className="font-display text-[1.75rem] leading-[1.05] tracking-tight md:text-4xl">
          {project.name}
        </h3>
        <span className="eyebrow shrink-0">
          {typeof index === "number"
            ? String(index + 1).padStart(2, "0")
            : completionYear(project.completionDate)}
        </span>
      </div>
      <p className="eyebrow mt-3">
        {project.industry} · {completionYear(project.completionDate)}
      </p>
    </Link>
  );
}
