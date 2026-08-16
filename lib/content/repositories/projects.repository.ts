import type { Project } from "@/types/content/project";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNullableString, asNumber, asString } from "../coerce";
import { parseMultiValue } from "../parse";

const FILE = "Projects.xlsx";
const SHEET = "Projects";

/** Reads all project rows from cmsfiles/Projects.xlsx :: Projects. */
export function readProjects(): Project[] {
  const rows = readSheetRows(FILE, SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SHEET),
    slug: asString(row.slug, "slug", FILE, SHEET),
    name: asString(row.name, "name", FILE, SHEET),
    clientName: asString(row.client_name, "client_name", FILE, SHEET),
    industry: asString(row.industry, "industry", FILE, SHEET),
    shortDescription: asString(row.short_description, "short_description", FILE, SHEET),
    description: asString(row.description, "description", FILE, SHEET),
    services: parseMultiValue(row.services as string | null),
    technologies: parseMultiValue(row.technologies as string | null),
    thumbnailUrl: asString(row.thumbnail_url, "thumbnail_url", FILE, SHEET),
    imageUrl: asString(row.image_url, "image_url", FILE, SHEET),
    projectUrl: asNullableString(row.project_url),
    caseStudyUrl: asNullableString(row.case_study_url),
    completionDate: asString(row.completion_date, "completion_date", FILE, SHEET),
    displayOrder: asNumber(row.display_order, "display_order", FILE, SHEET),
    isFeatured: asBoolean(row.is_featured, "is_featured", FILE, SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SHEET),
  }));
}
