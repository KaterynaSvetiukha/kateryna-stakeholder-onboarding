import type { Stakeholder } from "./types";

interface StakeholderListProps {
  stakeholders: Stakeholder[];
}

export const StakeholderList = ({ stakeholders }: StakeholderListProps) => {
  if (stakeholders.length === 0) {
    return <div className="empty-state">No stakeholders found</div>;
  }

  const internal = stakeholders.filter((s) => s.category === "internal");
  const external = stakeholders.filter((s) => s.category === "external");

  const render = (title: string, list: Stakeholder[]) => {
    if (list.length === 0) return null;

    return (
      <div className="stakeholder-section">
        <h2>{title}</h2>
        <ul className="stakeholder-ul">
          {list.map((s) => (
            <li key={s.id} className="stakeholder-item">
              <div className="stakeholder-header">
                <h3>{s.name}</h3>
                <span className={`influence-badge ${s.influence}`}>
                  {s.influence}
                </span>
              </div>
              <div className="stakeholder-org">
                {s.organization ? (
                  <span>{s.organization}</span>
                ) : (
                  <span className="fallback-text">
                    Organization not specified
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="stakeholder-list">
      {render("Internal stakeholders", internal)}
      {render("External stakeholders", external)}
    </div>
  );
};
