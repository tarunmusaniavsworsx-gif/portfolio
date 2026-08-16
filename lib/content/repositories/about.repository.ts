import type { About, CompanyValue } from "@/types/content/about";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNumber, asString } from "../coerce";

const FILE = "About.xlsx";
const ABOUT_SHEET = "About";
const VALUES_SHEET = "Values";

/** Reads the single About row from cmsfiles/About.xlsx :: About. */
export function readAbout(): About {
  const rows = readSheetRows(FILE, ABOUT_SHEET);
  const row = rows[0];
  if (!row) {
    throw new Error(`cmsfiles/${FILE} :: ${ABOUT_SHEET} has no data.`);
  }

  return {
    id: asNumber(row.id, "id", FILE, ABOUT_SHEET),
    pageTitle: asString(row.page_title, "page_title", FILE, ABOUT_SHEET),
    headline: asString(row.headline, "headline", FILE, ABOUT_SHEET),
    description: asString(row.description, "description", FILE, ABOUT_SHEET),
    mission: asString(row.mission, "mission", FILE, ABOUT_SHEET),
    vision: asString(row.vision, "vision", FILE, ABOUT_SHEET),
    imageUrl: asString(row.image_url, "image_url", FILE, ABOUT_SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, ABOUT_SHEET),
  };
}

/** Reads all company-value rows from cmsfiles/About.xlsx :: Values. */
export function readCompanyValues(): CompanyValue[] {
  const rows = readSheetRows(FILE, VALUES_SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, VALUES_SHEET),
    title: asString(row.title, "title", FILE, VALUES_SHEET),
    description: asString(row.description, "description", FILE, VALUES_SHEET),
    icon: asString(row.icon, "icon", FILE, VALUES_SHEET),
    displayOrder: asNumber(row.display_order, "display_order", FILE, VALUES_SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, VALUES_SHEET),
  }));
}
