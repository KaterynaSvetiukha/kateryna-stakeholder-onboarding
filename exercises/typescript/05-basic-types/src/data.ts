import type { TeamMember } from "./types";

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Олександр",
    role: "frontend",
    skills: ["Vue.js", "TypeScript", "Pinia"],
    availability: "available",
  },
  {
    id: 2,
    name: "Марія",
    role: "backend",
    skills: ["Node.js", "PostgreSQL", "Express"],
    availability: "busy",
  },
  {
    id: 3,
    name: "Іван",
    role: "fullstack",
    skills: ["React", "Laravel", "MySQL"],
    availability: "available",
    avatarUrl:
      "https://e7.pngegg.com/pngimages/799/987/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png",
  },
  {
    id: 4,
    name: "Катерина",
    role: "frontend",
    skills: ["Angular", "RxJS", "SCSS"],
    availability: "busy",
    avatarUrl:
      "https://img.magnific.com/premium-vector/people-profile-icon_24877-40756.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 5,
    name: "Дмитро",
    role: "backend",
    skills: ["Python", "Docker", "PostGIS"],
    availability: "available",
  },
];