import "server-only";
import type { About, CompanyValue } from "@/types/content/about";
import { readAbout, readCompanyValues } from "../repositories/about.repository";
import { byDisplayOrder } from "../sort";

/** Returns the About page content. */
export async function getAbout(): Promise<About> {
  return readAbout();
}

/** Returns active company values, ordered by displayOrder. */
export async function getCompanyValues(): Promise<CompanyValue[]> {
  return byDisplayOrder(readCompanyValues().filter((value) => value.isActive));
}
