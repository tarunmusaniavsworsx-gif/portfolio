import "server-only";
import type {
  HomepageHero,
  HomepageSection,
  HomepageStat,
} from "@/types/content/homepage";
import {
  readHomepageHero,
  readHomepageSections,
  readHomepageStats,
} from "../repositories/homepage.repository";
import { byDisplayOrder } from "../sort";

/** Returns the homepage hero content. */
export async function getHomepageHero(): Promise<HomepageHero> {
  return readHomepageHero();
}

/** Returns active homepage stats, ordered by displayOrder. */
export async function getHomepageStats(): Promise<HomepageStat[]> {
  return byDisplayOrder(readHomepageStats().filter((stat) => stat.isActive));
}

/** Returns active homepage sections, ordered by displayOrder. */
export async function getHomepageSections(): Promise<HomepageSection[]> {
  return byDisplayOrder(readHomepageSections().filter((section) => section.isActive));
}

/** Returns a single homepage section by its `sectionKey` (e.g. "about"), or null. */
export async function getHomepageSectionByKey(
  sectionKey: string,
): Promise<HomepageSection | null> {
  const sections = await getHomepageSections();
  return sections.find((section) => section.sectionKey === sectionKey) ?? null;
}
