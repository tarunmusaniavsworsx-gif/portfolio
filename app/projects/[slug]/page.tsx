import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { getCompany, getProjectBySlug, getProjects } from "@/lib/content/queries";
import { ProjectHero } from "./ProjectHero";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [project, company] = await Promise.all([getProjectBySlug(slug), getCompany()]);
  if (!project) return { title: `Project — ${company.name}` };

  return {
    title: `${project.name} — ${company.name}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} — ${company.name}`,
      description: project.shortDescription,
    },
  };
}

function completionYear(completionDate: string): string {
  const parsed = new Date(completionDate);
  return Number.isNaN(parsed.getTime()) ? completionDate : String(parsed.getFullYear());
}

export default async function ProjectDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);
  if (!project) notFound();

  const others = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  const facts = [
    { label: "Client", value: project.clientName },
    { label: "Industry", value: project.industry },
    { label: "Completed", value: completionYear(project.completionDate) },
    { label: "Services", value: project.services.join(", ") },
  ];

  return (
    <article>
      <section className="relative h-[88svh] w-full overflow-hidden">
        <ProjectHero cover={project.imageUrl} title={project.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-foreground/20" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-16 md:px-12 md:pb-20">
          <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-background/70">
            {project.industry}
          </p>
          <h1 className="mt-5 font-display text-[3rem] leading-[0.96] tracking-tight text-background md:text-[7rem]">
            {project.name}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40">
        <Reveal className="grid gap-14 md:grid-cols-12">
          <p className="font-display text-[1.75rem] leading-[1.2] tracking-tight md:col-span-7 md:text-[3rem]">
            {project.shortDescription}
          </p>
          <dl className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-9 md:self-end">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-border pt-4">
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-2 text-sm">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-28 grid gap-8 md:mt-40 md:grid-cols-12">
          <h2 className="eyebrow md:col-span-3">About the project</h2>
          <div className="max-w-3xl md:col-span-9">
            <p className="text-base leading-8 text-muted-foreground">{project.description}</p>
            {project.technologies.length > 0 && (
              <p className="mt-8 text-sm">
                <span className="eyebrow mr-3 inline">Materials</span>
                {project.technologies.join(" · ")}
              </p>
            )}
            {(project.projectUrl || project.caseStudyUrl) && (
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                {project.projectUrl && (
                  <a href={project.projectUrl} className="link-underline text-sm uppercase tracking-[0.18em]">
                    Visit live project →
                  </a>
                )}
                {project.caseStudyUrl && (
                  <a href={project.caseStudyUrl} className="link-underline text-sm uppercase tracking-[0.18em]">
                    Read case study →
                  </a>
                )}
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-28 md:mt-40">
          <ProjectGallery images={[project.imageUrl, project.thumbnailUrl]} title={project.name} />
        </div>

        {others.length > 0 && (
          <div className="mt-32 border-t border-border pt-14 md:mt-48">
            <p className="eyebrow">Next projects</p>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {others.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="group">
                  <div className="overflow-hidden bg-secondary">
                    <img
                      src={p.thumbnailUrl}
                      alt={p.name}
                      width={1400}
                      height={1000}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl tracking-tight md:text-3xl">
                    {p.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
