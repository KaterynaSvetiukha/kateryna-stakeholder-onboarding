import { teamMembers } from "./data";
import { filterByRole, countAvailable, formatMember } from "./functions";
import { Role } from "./types";

console.log("Учасники команди:");
teamMembers.forEach((member) => console.log(formatMember(member)));

console.log("Фільтрація за роллю:");
const roles: Role[] = ["frontend", "backend", "fullstack"];
roles.forEach(role => {
    const members = filterByRole(teamMembers, role);
    console.log(`Роль ${role}: ${members.length} осіб`);
});

const available = countAvailable(teamMembers);
console.log("Кількість доступних учасників команди: ", available);