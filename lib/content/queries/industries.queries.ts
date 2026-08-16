import "server-only";
import type { Industry } from "@/types/content/industry";
import { readIndustries } from "../repositories/industries.repository";
import { byDisplayOrder } from "../sort";

/** Returns all active industries, ordered by displayOrder. */
export async function getIndustries(): Promise<Industry[]> {
  return byDisplayOrder(readIndustries().filter((industry) => industry.isActive));
}

/** Returns active, featured industries, ordered by displayOrder. */
export async function getFeaturedIndustries(): Promise<Industry[]> {
  const industries = await getIndustries();
  return industries.filter((industry) => industry.isFeatured);
}

/** Returns a single active industry by slug, or null if not found. */
export async function getIndustryBySlug(slug: string): Promise<Industry | null> {
  const industries = await getIndustries();
  return industries.find((industry) => industry.slug === slug) ?? null;
}
