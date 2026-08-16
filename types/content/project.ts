/**
 * Source: cmsfiles/Projects.xlsx — sheet "Projects" (one row per project).
 *
 * Excel column          -> Application field
 * ----------------------   --------------------
 * id                    -> id
 * slug                  -> slug
 * name                  -> name
 * client_name           -> clientName
 * industry              -> industry
 * short_description     -> shortDescription
 * description           -> description
 * services              -> services      (semicolon-delimited in Excel, e.g.
 *                                          "Residential Architecture;Interior Design")
 * technologies          -> technologies  (semicolon-delimited in Excel; holds the
 *                                          project's materials for this architecture
 *                                          firm, e.g. "Board-formed concrete;Glass;Teak" —
 *                                          named "technologies" because that's the
 *                                          Excel column name, kept unrenamed per the
 *                                          "preserve Excel column names" rule)
 * thumbnail_url         -> thumbnailUrl
 * image_url             -> imageUrl
 * project_url           -> projectUrl
 * case_study_url        -> caseStudyUrl
 * completion_date       -> completionDate
 * display_order         -> displayOrder
 * is_featured           -> isFeatured
 * is_active             -> isActive
 *
 * `services` and `technologies` arrive from Excel as semicolon-delimited
 * strings and must be split with `parseMultiValue` (lib/content/parse.ts)
 * — that conversion is centralized there rather than duplicated per file.
 */
export interface Project {
  id: number;
  slug: string;
  name: string;
  clientName: string;
  industry: string;
  shortDescription: string;
  description: string;
  services: string[];
  technologies: string[];
  thumbnailUrl: string;
  imageUrl: string;
  /** Not every project has a live site or a published case study. */
  projectUrl: string | null;
  caseStudyUrl: string | null;
  /** ISO date string (Excel stores e.g. "2026-02-15"). */
  completionDate: string;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
}
