import "server-only";
import type { Service } from "@/types/content/service";
import { readServices } from "../repositories/services.repository";
import { byDisplayOrder } from "../sort";

/** Returns all active services, ordered by displayOrder. */
export async function getServices(): Promise<Service[]> {
  return byDisplayOrder(readServices().filter((service) => service.isActive));
}

/** Returns active, featured services, ordered by displayOrder. */
export async function getFeaturedServices(): Promise<Service[]> {
  const services = await getServices();
  return services.filter((service) => service.isFeatured);
}

/** Returns a single active service by slug, or null if not found. */
export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getServices();
  return services.find((service) => service.slug === slug) ?? null;
}
