import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { getCompany, getIndustries, getProjects } from "@/lib/content/queries";
import { ProjectsFilter } from "./ProjectsFilter";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany();
  return {
    title: `Projects — ${company.name}`,
    description: `Selected client work delivered by ${company.name}.`,
    openGraph: {
      title: `Projects — ${company.name}`,
      description: `Selected client work delivered by ${company.name}.`,
    },
  };
}

export default async function ProjectsPage() {
  const [projects, industries] = await Promise.all([getProjects(), getIndustries()]);
  const industryNames = industries.map((industry) => industry.name);

  return (
    <div className="mx-auto max-w-[1600px] px-6 pb-32 pt-32 md:px-12 md:pb-56 md:pt-56">
      <Reveal>
        <p className="eyebrow">Selected work</p>
        <h1 className="mt-8 max-w-3xl font-display text-[3.25rem] leading-[0.94] tracking-tight md:text-[8rem]">
          Projects
        </h1>
      </Reveal>

      <Reveal delay={0.1}>
        <ProjectsFilter projects={projects} industries={industryNames} />
      </Reveal>
    </div>
  );
}
