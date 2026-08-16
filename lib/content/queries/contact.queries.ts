import "server-only";
import type { ContactOffice } from "@/types/content/contact";
import { readContactOffices } from "../repositories/contact.repository";

/** Returns all active contact offices. */
export async function getContactOffices(): Promise<ContactOffice[]> {
  return readContactOffices().filter((office) => office.isActive);
}

/**
 * Returns the primary contact office, if one is marked `is_primary`,
 * falling back to the first active office.
 */
export async function getPrimaryContactOffice(): Promise<ContactOffice | null> {
  const offices = await getContactOffices();
  return offices.find((office) => office.isPrimary) ?? offices[0] ?? null;
}
