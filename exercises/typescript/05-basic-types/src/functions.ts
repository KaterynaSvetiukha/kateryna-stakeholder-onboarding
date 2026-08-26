import type { TeamMember, Role } from "./types";

export function countAvailable(members: TeamMember[]): number {
  return members.filter((member) => member.availability === "available").length;
}

export function filterByRole(members: TeamMember[], role: Role): TeamMember[] {
  return members.filter((member) => member.role === role);
}

export function formatMember(member: TeamMember): string {
    const isAvatar = member.avatarUrl ? 'Має аватар' : 'Не має аватара';

    return `${member.role.toUpperCase()}: ${member.name} (${member.availability}) - ${isAvatar}. Навички: ${member.skills.join(", ")}`;
}