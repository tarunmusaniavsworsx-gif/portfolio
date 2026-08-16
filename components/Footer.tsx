import Link from "next/link";
import type { Company } from "@/types/content/company";
import type { ContactOffice } from "@/types/content/contact";

export function Footer({
  company,
  office,
}: {
  company: Company;
  office: ContactOffice | null;
}) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-3xl leading-[1.15] md:text-5xl">{company.name}</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              {company.tagline}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow">Office</p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {office?.address ?? company.address}
              <br />
              {office?.city ?? company.city}
              {office?.state ? `, ${office.state}` : ""}
              {office?.postalCode ? ` ${office.postalCode}` : ""}
              <br />
              {office?.country ?? company.country}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${company.email}`} className="link-underline">
                  {company.email}
                </a>
              </li>
              <li>
                <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="link-underline">
                  {company.phone}
                </a>
              </li>
              <li className="pt-4">
                <Link href="/contact" className="link-underline text-foreground">
                  Start a project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs tracking-wide text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}
          </p>
          <div className="flex gap-5">
            {company.linkedinUrl && (
              <a href={company.linkedinUrl} className="link-underline">
                LinkedIn
              </a>
            )}
            {company.twitterUrl && (
              <a href={company.twitterUrl} className="link-underline">
                Twitter
              </a>
            )}
            {company.instagramUrl && (
              <a href={company.instagramUrl} className="link-underline">
                Instagram
              </a>
            )}
            {company.facebookUrl && (
              <a href={company.facebookUrl} className="link-underline">
                Facebook
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
