import "server-only";
import type { Company } from "@/types/content/company";
import { readCompany } from "../repositories/company.repository";

/**
 * Returns the site's company profile.
 *
 * Marked `async` even though today's implementation is synchronous (a
 * local file read) so this signature doesn't need to change when the
 * content source becomes a database or remote API in a later layer.
 */
export async function getCompany(): Promise<Company> {
  return readCompany();
}
