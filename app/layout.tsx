import type { Metadata } from "next";
import { Instrument_Serif, Work_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { getCompany, getPrimaryContactOffice } from "@/lib/content/queries";

// Content comes from cmsfiles/*.xlsx, edited directly on disk with no admin UI
// or API in front of it — force dynamic rendering so every request re-reads
// the files (excel-reader.ts invalidates its cache by each file's mtime)
// instead of serving a build-time snapshot.
export const dynamic = "force-dynamic";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display-src",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans-src",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany();
  const title = `${company.name} — ${company.tagline}`;

  return {
    title,
    description: company.description,
    authors: [{ name: company.name }],
    icons: { icon: company.faviconUrl },
    openGraph: {
      title,
      description: company.description,
      type: "website",
      images: [company.logoUrl],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: company.description,
      images: [company.logoUrl],
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [company, primaryOffice] = await Promise.all([
    getCompany(),
    getPrimaryContactOffice(),
  ]);

  return (
    <html lang="en" className={`${instrumentSerif.variable} ${workSans.variable}`}>
      <body>
        <Navbar companyName={company.name} tagline={company.tagline} />
        <main>
          {/* Required: nested routes render here. Removing children breaks all child routes. */}
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer company={company} office={primaryOffice} />
      </body>
    </html>
  );
}
