import { Card } from "./Card";
import { SkillBadge } from "./SkillBadge";
import type { TeamMember } from "./types";

interface TeamMemberCardProps {
  member: TeamMember;
}

export const TeamMemberCard = ({ member }: TeamMemberCardProps) => {
  const fallBackInitial = member.name.charAt(0).toUpperCase();
  return (
    <Card>
      <div className="avatar-wrapper">
        {member.avatarUrl ? (
          <img
            src={member.avatarUrl}
            alt={member.name}
            className="avatar-img"
          />
        ) : (
          <div className="avatar-fallback">{fallBackInitial}</div>
        )}
      </div>
      <div className="member-info">
        <h3>{member.name}</h3>
        <p className="role-text">{member.role}</p>
        <p className="bio-text">{member.bio}</p>
        <p className={`status ${member.availability}`}>
          {member.availability === "available" ? "Доступний" : "Зайнятий"}
        </p>
        <div className="skills-list">
          {member.skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      </div>
    </Card>
  );
};
