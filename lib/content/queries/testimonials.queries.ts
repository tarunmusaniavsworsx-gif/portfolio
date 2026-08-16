import "server-only";
import type { Testimonial } from "@/types/content/testimonial";
import { readTestimonials } from "../repositories/testimonials.repository";
import { byDisplayOrder } from "../sort";

/** Returns all active testimonials, ordered by displayOrder. */
export async function getTestimonials(): Promise<Testimonial[]> {
  return byDisplayOrder(readTestimonials().filter((testimonial) => testimonial.isActive));
}

/** Returns active, featured testimonials, ordered by displayOrder. */
export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const testimonials = await getTestimonials();
  return testimonials.filter((testimonial) => testimonial.isFeatured);
}
