/**
 * Barrel export for all Excel-sourced content types.
 *
 * These types describe the application-facing content model only — they
 * have no knowledge of Excel, files, or fetching. Reading cmsfiles/*.xlsx
 * into these shapes is a Layer 2 concern (data access layer).
 */
export type { Company } from "./company";
export type { About, CompanyValue } from "./about";
export type { HomepageHero, HomepageStat, HomepageSection } from "./homepage";
export type { Service } from "./service";
export type { Project } from "./project";
export type { Testimonial } from "./testimonial";
export type { TeamMember } from "./team-member";
export type { Client } from "./client";
export type { Industry } from "./industry";
export type { ContactOffice } from "./contact";
