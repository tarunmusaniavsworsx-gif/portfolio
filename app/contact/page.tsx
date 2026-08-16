import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { getCompany, getContactOffices, getServices } from "@/lib/content/queries";
import { ContactForm } from "./ContactForm";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany();
  return {
    title: `Contact — ${company.name}`,
    description: `Get in touch with ${company.name} about a new project.`,
    openGraph: {
      title: `Contact — ${company.name}`,
      description: "Enquiries and new engagements.",
    },
  };
}

export default async function ContactPage() {
  const [company, offices, services] = await Promise.all([
    getCompany(),
    getContactOffices(),
    getServices(),
  ]);

  const projectTypePlaceholder =
    services.length > 0
      ? services
          .slice(0, 3)
          .map((s) => s.name)
          .join(" / ")
      : "Tell us what you need";

  return (
    <div className="mx-auto max-w-[1600px] px-6 pb-28 pt-36 md:px-12 md:pt-48">
      <Reveal>
        <p className="eyebrow">Enquiries</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight md:text-8xl">
          Let&apos;s begin with a conversation.
        </h1>
      </Reveal>

      <div className="mt-20 grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <ContactForm projectTypePlaceholder={projectTypePlaceholder} />
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
          <div className="space-y-10">
            <div className="border-t border-border pt-4">
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${company.email}`}
                className="link-underline mt-3 inline-block text-sm"
              >
                {company.email}
              </a>
            </div>
            <div className="border-t border-border pt-4">
              <p className="eyebrow">Telephone</p>
              <a
                href={`tel:${company.phone.replace(/\s+/g, "")}`}
                className="link-underline mt-3 inline-block text-sm"
              >
                {company.phone}
              </a>
            </div>

            {offices.map((office) => (
              <div key={office.id} className="border-t border-border pt-4">
                <p className="eyebrow">
                  {office.officeName}
                  {office.isPrimary ? " · Head office" : ""}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {office.address}
                  <br />
                  {office.city}
                  {office.state ? `, ${office.state}` : ""} {office.postalCode}
                  <br />
                  {office.country}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {office.officeHours}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
