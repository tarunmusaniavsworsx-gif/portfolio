import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { TestimonialCard } from "@/components/TestimonialCard";
import { getCompany, getTestimonials } from "@/lib/content/queries";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany();
  return {
    title: `Testimonials — ${company.name}`,
    description: `What clients and collaborators say about working with ${company.name}.`,
    openGraph: {
      title: `Testimonials — ${company.name}`,
      description: "Words from clients and collaborators.",
    },
  };
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="mx-auto max-w-[1600px] px-6 pb-28 pt-36 md:px-12 md:pt-48">
      <Reveal>
        <p className="eyebrow">In their words</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight md:text-8xl">
          Testimonials
        </h1>
      </Reveal>

      <div className="mt-20 grid gap-x-12 gap-y-16 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={(i % 2) * 0.08}>
            <TestimonialCard
              quote={t.testimonial}
              name={t.clientName}
              role={`${t.designation}, ${t.company}`}
            />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-32 border-t border-border pt-12">
        <Link href="/contact" className="link-underline font-display text-4xl md:text-6xl">
          Start a conversation
        </Link>
      </Reveal>
    </div>
  );
}
