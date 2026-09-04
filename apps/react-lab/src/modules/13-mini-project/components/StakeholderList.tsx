import type { Stakeholder } from "../types";

interface StakeholderListProps {
  stakeholders: Stakeholder[];
  onEdit: (data: Stakeholder) => void;
  onDelete: (is: string) => void;
}

export const StakeholderList = ({
  stakeholders,
  onEdit,
  onDelete,
}: StakeholderListProps) => {
  if (stakeholders.length === 0) {
    return <div className="empty-state">No stakeholders found.</div>;
  }

  const deleteConfirm = (id: string) => {
    if (window.confirm("Are you sure you want to delete this stakeholder?")) {
      onDelete(id);
    }
  };

  return (
    <table className="stakeholder-table">
      <thead>
        <th>Name</th>
        <th>Email</th>
        <th>Role</th>
        <th>Organization</th>
        <th>Influence</th>
        <th>Actions</th>
      </thead>
      <tbody>
        {stakeholders.map((s) => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>
              <span className="badge-role">{s.role}</span>
            </td>
            <td>
              {s.organization && (
                <span className="badge outline">{s.organization}</span>
              )}
            </td>
            <td>
              {s.influence && (
                <span className="badge outline">{s.influence}</span>
              )}
            </td>
            <td className="table-actions">
              <button className="btn edit" onClick={() => onEdit(s)}>
                Edit
              </button>
              <button
                className="btn delete"
                onClick={() => deleteConfirm(s.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
