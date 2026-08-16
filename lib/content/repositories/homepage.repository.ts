import type {
  HomepageHero,
  HomepageSection,
  HomepageStat,
} from "@/types/content/homepage";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNullableString, asNumber, asString } from "../coerce";

const FILE = "Homepage.xlsx";
const HERO_SHEET = "Hero";
const STATS_SHEET = "Stats";
const SECTIONS_SHEET = "Sections";

/** Reads the single Hero row from cmsfiles/Homepage.xlsx :: Hero. */
export function readHomepageHero(): HomepageHero {
  const rows = readSheetRows(FILE, HERO_SHEET);
  const row = rows[0];
  if (!row) {
    throw new Error(`cmsfiles/${FILE} :: ${HERO_SHEET} has no data.`);
  }

  return {
    id: asNumber(row.id, "id", FILE, HERO_SHEET),
    headline: asString(row.headline, "headline", FILE, HERO_SHEET),
    subheadline: asString(row.subheadline, "subheadline", FILE, HERO_SHEET),
    description: asString(row.description, "description", FILE, HERO_SHEET),
    primaryCtaText: asString(row.primary_cta_text, "primary_cta_text", FILE, HERO_SHEET),
    primaryCtaUrl: asString(row.primary_cta_url, "primary_cta_url", FILE, HERO_SHEET),
    secondaryCtaText: asNullableString(row.secondary_cta_text),
    secondaryCtaUrl: asNullableString(row.secondary_cta_url),
    backgroundImageUrl: asString(
      row.background_image_url,
      "background_image_url",
      FILE,
      HERO_SHEET,
    ),
    isActive: asBoolean(row.is_active, "is_active", FILE, HERO_SHEET),
  };
}

/** Reads all stat rows from cmsfiles/Homepage.xlsx :: Stats. */
export function readHomepageStats(): HomepageStat[] {
  const rows = readSheetRows(FILE, STATS_SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, STATS_SHEET),
    label: asString(row.label, "label", FILE, STATS_SHEET),
    value: asNumber(row.value, "value", FILE, STATS_SHEET),
    suffix: asNullableString(row.suffix),
    displayOrder: asNumber(row.display_order, "display_order", FILE, STATS_SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, STATS_SHEET),
  }));
}

/** Reads all section rows from cmsfiles/Homepage.xlsx :: Sections. */
export function readHomepageSections(): HomepageSection[] {
  const rows = readSheetRows(FILE, SECTIONS_SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SECTIONS_SHEET),
    sectionKey: asString(row.section_key, "section_key", FILE, SECTIONS_SHEET),
    title: asString(row.title, "title", FILE, SECTIONS_SHEET),
    subtitle: asNullableString(row.subtitle),
    description: asString(row.description, "description", FILE, SECTIONS_SHEET),
    imageUrl: asString(row.image_url, "image_url", FILE, SECTIONS_SHEET),
    ctaText: asNullableString(row.cta_text),
    ctaUrl: asNullableString(row.cta_url),
    displayOrder: asNumber(row.display_order, "display_order", FILE, SECTIONS_SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SECTIONS_SHEET),
  }));
}
