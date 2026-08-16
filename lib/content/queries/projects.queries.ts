import "server-only";
import type { Project } from "@/types/content/project";
import { readProjects } from "../repositories/projects.repository";
import { byDisplayOrder } from "../sort";

/** Returns all active projects, ordered by displayOrder. */
export async function getProjects(): Promise<Project[]> {
  return byDisplayOrder(readProjects().filter((project) => project.isActive));
}

/** Returns active, featured projects, ordered by displayOrder. */
export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.isFeatured);
}

/** Returns a single active project by slug, or null if not found. */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

/** Returns active projects belonging to a given industry name. */
export async function getProjectsByIndustry(industry: string): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter(
    (project) => project.industry.toLowerCase() === industry.toLowerCase(),
  );
}
