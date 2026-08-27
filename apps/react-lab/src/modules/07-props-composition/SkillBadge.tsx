interface SkillBadgeProps {
  skill: string;
}

export const SkillBadge = ({ skill }: SkillBadgeProps) => {
  return <span className="skill-badge">{skill}</span>;
};
