import type { Client } from "@/types/content/client";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNullableString, asNumber, asString } from "../coerce";

const FILE = "Clients.xlsx";
const SHEET = "Clients";

/** Reads all client rows from cmsfiles/Clients.xlsx :: Clients. */
export function readClients(): Client[] {
  const rows = readSheetRows(FILE, SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SHEET),
    name: asString(row.name, "name", FILE, SHEET),
    logoUrl: asString(row.logo_url, "logo_url", FILE, SHEET),
    websiteUrl: asNullableString(row.website_url),
    industry: asString(row.industry, "industry", FILE, SHEET),
    displayOrder: asNumber(row.display_order, "display_order", FILE, SHEET),
    isFeatured: asBoolean(row.is_featured, "is_featured", FILE, SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SHEET),
  }));
}
