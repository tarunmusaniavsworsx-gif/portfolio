import "server-only";
import type { Client } from "@/types/content/client";
import { readClients } from "../repositories/clients.repository";
import { byDisplayOrder } from "../sort";

/** Returns all active clients, ordered by displayOrder. */
export async function getClients(): Promise<Client[]> {
  return byDisplayOrder(readClients().filter((client) => client.isActive));
}

/** Returns active, featured clients, ordered by displayOrder. */
export async function getFeaturedClients(): Promise<Client[]> {
  const clients = await getClients();
  return clients.filter((client) => client.isFeatured);
}
