import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import {
  getAbout,
  getCompany,
  getFeaturedProjects,
  getFeaturedTestimonials,
  getHomepageHero,
  getHomepageSectionByKey,
  getHomepageStats,
  getProjects,
  getServices,
  getTestimonials,
} from "@/lib/content/queries";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany();
  return {
    title: `${company.name} — ${company.tagline}`,
    description: company.description,
    openGraph: {
      title: `${company.name} — ${company.tagline}`,
      description: company.description,
    },
  };
}

export default async function Home() {
  const [
    company,
    hero,
    stats,
    aboutSection,
    servicesSection,
    workSection,
    about,
    allProjects,
    featuredProjects,
    services,
    testimonials,
    featuredTestimonials,
  ] = await Promise.all([
    getCompany(),
    getHomepageHero(),
    getHomepageStats(),
    getHomepageSectionByKey("about"),
    getHomepageSectionByKey("services"),
    getHomepageSectionByKey("work"),
    getAbout(),
    getProjects(),
    getFeaturedProjects(),
    getServices(),
    getTestimonials(),
    getFeaturedTestimonials(),
  ]);

  const projectsToShow = (featuredProjects.length > 0 ? featuredProjects : allProjects).slice(
    0,
    4,
  );
  const testimonialsToShow = (
    featuredTestimonials.length > 0 ? featuredTestimonials : testimonials
  ).slice(0, 2);

  return (
    <>
      <Hero
        eyebrow={`${company.city}, ${company.country}`}
        headline={hero.headline}
        subheadline={hero.subheadline}
        description={hero.description}
        backgroundImageUrl={hero.backgroundImageUrl}
        primaryCtaText={hero.primaryCtaText}
        primaryCtaUrl={hero.primaryCtaUrl}
        secondaryCtaText={hero.secondaryCtaText}
        secondaryCtaUrl={hero.secondaryCtaUrl}
      />

      {/* Stats */}
      {stats.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 md:py-32">
          <Reveal className="grid grid-cols-2 gap-10 border-t border-border pt-10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id}>
                <p className="font-display text-4xl tracking-tight md:text-6xl">
                  {stat.value}
                  {stat.suffix ?? ""}
                </p>
                <p className="eyebrow mt-2">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </section>
      )}

      {/* Statement */}
      {aboutSection && (
        <section className="mx-auto max-w-[1600px] px-6 py-32 md:px-12 md:py-56">
          <Reveal className="grid gap-10 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">{aboutSection.subtitle ?? "Studio"}</p>
            <p className="font-display text-[2.25rem] leading-[1.12] tracking-tight md:col-span-9 md:text-[4.5rem]">
              {aboutSection.title}
            </p>
          </Reveal>
        </section>
      )}

      {/* Featured projects */}
      {projectsToShow.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 pb-32 md:px-12 md:pb-56">
          <Reveal>
            <div className="flex items-baseline justify-between border-b border-border pb-6">
              <p className="eyebrow">{workSection?.subtitle ?? "Selected work"}</p>
              <Link href="/projects" className="link-underline text-[0.7rem] uppercase tracking-[0.22em]">
                All projects
              </Link>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-x-10 gap-y-24 md:mt-24 md:grid-cols-12 md:gap-y-40">
            {projectsToShow.map((p, i) => (
              <Reveal
                key={p.slug}
                delay={(i % 2) * 0.08}
                className={
                  i % 2 === 0 ? "md:col-span-7" : "md:col-span-5 md:col-start-8 md:mt-40"
                }
              >
                <ProjectCard
                  project={p}
                  index={i}
                  ratio={i % 2 === 0 ? "aspect-[4/5] md:aspect-[4/3]" : "aspect-[4/5]"}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* About preview */}
      <section className="mx-auto max-w-[1600px] px-6 pb-32 md:px-12 md:pb-56">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <img
              src={about.imageUrl}
              alt={about.headline}
              width={1000}
              height={1250}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8 md:self-center">
            <p className="eyebrow">{about.pageTitle}</p>
            <p className="mt-8 font-display text-[2rem] leading-[1.15] tracking-tight md:text-[3.25rem]">
              {about.headline}
            </p>
            <Link
              href="/about"
              className="link-underline mt-12 inline-block text-[0.7rem] uppercase tracking-[0.22em]"
            >
              More about us
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 pb-32 md:px-12 md:pb-56">
          <Reveal>
            <p className="eyebrow">{servicesSection?.subtitle ?? "Services"}</p>
            <h2 className="mt-8 max-w-2xl font-display text-[2.75rem] leading-[0.98] tracking-tight md:text-[5.5rem]">
              {servicesSection?.title ?? "What we take on"}
            </h2>
          </Reveal>
          <div className="mt-16 md:mt-24">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.04}>
                <ServiceCard
                  index={String(i + 1).padStart(2, "0")}
                  name={s.name}
                  shortDescription={s.shortDescription}
                />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="link-underline mt-10 inline-block text-[0.7rem] uppercase tracking-[0.22em]"
            >
              All services
            </Link>
          </Reveal>
        </section>
      )}

      {/* Testimonials preview */}
      {testimonialsToShow.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 pb-32 md:px-12 md:pb-56">
          <Reveal>
            <div className="flex items-baseline justify-between">
              <p className="eyebrow">Clients</p>
              <Link
                href="/testimonials"
                className="link-underline text-[0.7rem] uppercase tracking-[0.22em]"
              >
                All testimonials
              </Link>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-16 gap-y-14 md:mt-20 md:grid-cols-2">
            {testimonialsToShow.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08}>
                <TestimonialCard
                  quote={t.testimonial}
                  name={t.clientName}
                  role={`${t.designation}, ${t.company}`}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="mx-auto max-w-[1600px] px-6 pb-36 md:px-12 md:pb-56">
        <Reveal className="border-t border-border pt-14">
          <p className="eyebrow">Enquiries</p>
          <Link
            href="/contact"
            className="link-underline mt-8 inline-block font-display text-[3rem] leading-[0.95] tracking-tight md:text-[8rem]"
          >
            Start a project
          </Link>
          <p className="mt-10 max-w-md text-sm leading-8 text-muted-foreground">
            {company.tagline}
          </p>
        </Reveal>
      </section>
    </>
  );
}
