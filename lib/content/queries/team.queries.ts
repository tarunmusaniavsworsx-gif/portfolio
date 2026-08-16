import "server-only";
import type { TeamMember } from "@/types/content/team-member";
import { readTeamMembers } from "../repositories/team.repository";
import { byDisplayOrder } from "../sort";

/** Returns all active team members, ordered by displayOrder. */
export async function getTeamMembers(): Promise<TeamMember[]> {
  return byDisplayOrder(readTeamMembers().filter((member) => member.isActive));
}

/** Returns active, featured team members, ordered by displayOrder. */
export async function getFeaturedTeamMembers(): Promise<TeamMember[]> {
  const members = await getTeamMembers();
  return members.filter((member) => member.isFeatured);
}
