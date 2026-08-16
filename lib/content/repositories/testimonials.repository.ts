import type { Testimonial } from "@/types/content/testimonial";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNumber, asString } from "../coerce";

const FILE = "Testimonials.xlsx";
const SHEET = "Testimonials";

/** Reads all testimonial rows from cmsfiles/Testimonials.xlsx :: Testimonials. */
export function readTestimonials(): Testimonial[] {
  const rows = readSheetRows(FILE, SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SHEET),
    clientName: asString(row.client_name, "client_name", FILE, SHEET),
    designation: asString(row.designation, "designation", FILE, SHEET),
    company: asString(row.company, "company", FILE, SHEET),
    testimonial: asString(row.testimonial, "testimonial", FILE, SHEET),
    photoUrl: asString(row.photo_url, "photo_url", FILE, SHEET),
    rating: asNumber(row.rating, "rating", FILE, SHEET),
    displayOrder: asNumber(row.display_order, "display_order", FILE, SHEET),
    isFeatured: asBoolean(row.is_featured, "is_featured", FILE, SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SHEET),
  }));
}
