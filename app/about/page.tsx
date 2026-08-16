import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  getAbout,
  getCompany,
  getCompanyValues,
  getTeamMembers,
} from "@/lib/content/queries";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const [company, about] = await Promise.all([getCompany(), getAbout()]);
  return {
    title: `${about.pageTitle} — ${company.name}`,
    description: about.description,
    openGraph: {
      title: `${about.pageTitle} — ${company.name}`,
      description: about.description,
    },
  };
}

export default async function AboutPage() {
  const [about, values, team] = await Promise.all([
    getAbout(),
    getCompanyValues(),
    getTeamMembers(),
  ]);

  return (
    <div className="mx-auto max-w-[1600px] px-6 pb-28 pt-36 md:px-12 md:pt-48">
      <Reveal>
        <p className="eyebrow">{about.pageTitle}</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight md:text-8xl">
          {about.headline}
        </h1>
      </Reveal>

      <div className="mt-20 grid gap-14 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <img
            src={about.imageUrl}
            alt={about.headline}
            width={1000}
            height={1250}
            loading="lazy"
            className="w-full object-cover"
          />
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-7 md:self-center">
          <p className="text-base leading-8 text-muted-foreground">{about.description}</p>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div className="border-t border-border pt-4">
              <p className="eyebrow">Mission</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{about.mission}</p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="eyebrow">Vision</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{about.vision}</p>
            </div>
          </div>
        </Reveal>
      </div>

      {values.length > 0 && (
        <section className="mt-32">
          <Reveal>
            <p className="eyebrow">What we value</p>
          </Reveal>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.05}>
                <div className="border-t border-border pt-4">
                  <h3 className="font-display text-2xl">{v.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="mt-32">
          <Reveal>
            <p className="eyebrow">Leadership & team</p>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.id} delay={(i % 3) * 0.06}>
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <h3 className="mt-5 font-display text-2xl leading-tight">{member.name}</h3>
                <p className="eyebrow mt-1">
                  {member.designation}
                  {member.department ? ` · ${member.department}` : ""}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{member.bio}</p>
                {member.linkedinUrl && (
                  <a href={member.linkedinUrl} className="link-underline mt-3 inline-block text-xs uppercase tracking-[0.18em]">
                    LinkedIn
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <Reveal className="mt-32 border-t border-border pt-12">
        <Link href="/projects" className="link-underline font-display text-4xl md:text-6xl">
          See the work
        </Link>
      </Reveal>
    </div>
  );
}
