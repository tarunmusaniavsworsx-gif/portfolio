import type { Company } from "@/types/content/company";
import { readSheetRows } from "../excel-reader";
import { asNullableString, asNumber, asString } from "../coerce";

const FILE = "Company.xlsx";
const SHEET = "Company";

/** Reads the single Company row from cmsfiles/Company.xlsx. */
export function readCompany(): Company {
  const rows = readSheetRows(FILE, SHEET);
  const row = rows[0];
  if (!row) {
    throw new Error(`cmsfiles/${FILE} :: ${SHEET} has no data.`);
  }

  return {
    id: asNumber(row.id, "id", FILE, SHEET),
    name: asString(row.name, "name", FILE, SHEET),
    tagline: asString(row.tagline, "tagline", FILE, SHEET),
    description: asString(row.description, "description", FILE, SHEET),
    logoUrl: asString(row.logo_url, "logo_url", FILE, SHEET),
    faviconUrl: asString(row.favicon_url, "favicon_url", FILE, SHEET),
    email: asString(row.email, "email", FILE, SHEET),
    phone: asString(row.phone, "phone", FILE, SHEET),
    address: asString(row.address, "address", FILE, SHEET),
    city: asString(row.city, "city", FILE, SHEET),
    country: asString(row.country, "country", FILE, SHEET),
    linkedinUrl: asNullableString(row.linkedin_url),
    facebookUrl: asNullableString(row.facebook_url),
    instagramUrl: asNullableString(row.instagram_url),
    twitterUrl: asNullableString(row.twitter_url),
  };
}
