/**
 * Public entry point for reading site content.
 *
 * Server Components and (later) API routes should import from here rather
 * than reaching into lib/content/repositories or lib/content/excel-reader
 * directly — this file is the boundary that will stay stable if the
 * content source ever moves off Excel.
 *
 *   import { getProjects, getCompany } from "@/lib/content/queries";
 */
export { getCompany } from "./company.queries";
export { getAbout, getCompanyValues } from "./about.queries";
export {
  getHomepageHero,
  getHomepageStats,
  getHomepageSections,
  getHomepageSectionByKey,
} from "./homepage.queries";
export { getServices, getFeaturedServices, getServiceBySlug } from "./services.queries";
export {
  getProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectsByIndustry,
} from "./projects.queries";
export { getTestimonials, getFeaturedTestimonials } from "./testimonials.queries";
export { getTeamMembers, getFeaturedTeamMembers } from "./team.queries";
export { getClients, getFeaturedClients } from "./clients.queries";
export {
  getIndustries,
  getFeaturedIndustries,
  getIndustryBySlug,
} from "./industries.queries";
export { getContactOffices, getPrimaryContactOffice } from "./contact.queries";
