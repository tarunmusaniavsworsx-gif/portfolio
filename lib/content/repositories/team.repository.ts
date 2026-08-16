import type { TeamMember } from "@/types/content/team-member";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNullableString, asNumber, asString } from "../coerce";

const FILE = "Team.xlsx";
const SHEET = "Team";

/** Reads all team-member rows from cmsfiles/Team.xlsx :: Team. */
export function readTeamMembers(): TeamMember[] {
  const rows = readSheetRows(FILE, SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SHEET),
    name: asString(row.name, "name", FILE, SHEET),
    designation: asString(row.designation, "designation", FILE, SHEET),
    department: asNullableString(row.department),
    bio: asString(row.bio, "bio", FILE, SHEET),
    photoUrl: asString(row.photo_url, "photo_url", FILE, SHEET),
    linkedinUrl: asNullableString(row.linkedin_url),
    email: asString(row.email, "email", FILE, SHEET),
    displayOrder: asNumber(row.display_order, "display_order", FILE, SHEET),
    isFeatured: asBoolean(row.is_featured, "is_featured", FILE, SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SHEET),
  }));
}
