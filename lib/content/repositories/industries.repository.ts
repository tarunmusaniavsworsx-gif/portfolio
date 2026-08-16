import type { Industry } from "@/types/content/industry";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNumber, asString } from "../coerce";

const FILE = "Industries.xlsx";
const SHEET = "Industries";

/** Reads all industry rows from cmsfiles/Industries.xlsx :: Industries. */
export function readIndustries(): Industry[] {
  const rows = readSheetRows(FILE, SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SHEET),
    slug: asString(row.slug, "slug", FILE, SHEET),
    name: asString(row.name, "name", FILE, SHEET),
    shortDescription: asString(row.short_description, "short_description", FILE, SHEET),
    description: asString(row.description, "description", FILE, SHEET),
    icon: asString(row.icon, "icon", FILE, SHEET),
    imageUrl: asString(row.image_url, "image_url", FILE, SHEET),
    displayOrder: asNumber(row.display_order, "display_order", FILE, SHEET),
    isFeatured: asBoolean(row.is_featured, "is_featured", FILE, SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SHEET),
  }));
}
