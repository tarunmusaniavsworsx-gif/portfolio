import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { getCompany, getServices } from "@/lib/content/queries";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany();
  return {
    title: `Services — ${company.name}`,
    description: `Technology and consulting services offered by ${company.name}.`,
    openGraph: {
      title: `Services — ${company.name}`,
      description: `Technology and consulting services offered by ${company.name}.`,
    },
  };
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="mx-auto max-w-[1600px] px-6 pb-28 pt-36 md:px-12 md:pt-48">
      <Reveal>
        <p className="eyebrow">Our expertise</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight md:text-8xl">
          What we do
        </h1>
      </Reveal>

      <div className="mt-16 md:mt-24">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.04}>
            <ServiceCard
              index={String(i + 1).padStart(2, "0")}
              name={s.name}
              shortDescription={s.description}
            />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-32 border-t border-border pt-12">
        <Link href="/contact" className="link-underline font-display text-4xl md:text-6xl">
          Start a project
        </Link>
      </Reveal>
    </div>
  );
}
