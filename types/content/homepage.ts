/**
 * Source: cmsfiles/Homepage.xlsx — sheet "Hero" (single row).
 *
 * Excel column            -> Application field
 * ------------------------   --------------------
 * id                      -> id
 * headline                -> headline
 * subheadline             -> subheadline
 * description             -> description
 * primary_cta_text        -> primaryCtaText
 * primary_cta_url         -> primaryCtaUrl
 * secondary_cta_text      -> secondaryCtaText
 * secondary_cta_url       -> secondaryCtaUrl
 * background_image_url    -> backgroundImageUrl
 * is_active                -> isActive
 */
export interface HomepageHero {
  id: number;
  headline: string;
  subheadline: string;
  description: string;
  primaryCtaText: string;
  primaryCtaUrl: string;
  /** A homepage hero may ship with only one call to action. */
  secondaryCtaText: string | null;
  secondaryCtaUrl: string | null;
  backgroundImageUrl: string;
  isActive: boolean;
}

/**
 * Source: cmsfiles/Homepage.xlsx — sheet "Stats" (one row per stat).
 *
 * Excel column     -> Application field
 * -----------------   --------------------
 * id               -> id
 * label            -> label
 * value            -> value
 * suffix           -> suffix
 * display_order    -> displayOrder
 * is_active        -> isActive
 */
export interface HomepageStat {
  id: number;
  label: string;
  value: number;
  /** e.g. "+" — a stat isn't required to have one. */
  suffix: string | null;
  displayOrder: number;
  isActive: boolean;
}

/**
 * Source: cmsfiles/Homepage.xlsx — sheet "Sections" (one row per homepage
 * content section, e.g. "about", "services", "work").
 *
 * Excel column     -> Application field
 * -----------------   --------------------
 * id               -> id
 * section_key      -> sectionKey
 * title            -> title
 * subtitle         -> subtitle
 * description      -> description
 * image_url        -> imageUrl
 * cta_text         -> ctaText
 * cta_url          -> ctaUrl
 * display_order    -> displayOrder
 * is_active        -> isActive
 */
export interface HomepageSection {
  id: number;
  sectionKey: string;
  title: string;
  subtitle: string | null;
  description: string;
  imageUrl: string;
  /** A section may be presentational only, with no call to action. */
  ctaText: string | null;
  ctaUrl: string | null;
  displayOrder: number;
  isActive: boolean;
}
