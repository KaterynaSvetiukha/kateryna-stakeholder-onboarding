import type { Stakeholder } from "./types"

interface StakeholderTable {
    stakeholders: Stakeholder[];
    onEdit: (id: string) => void;
    onDelete: (is: string) => void;
}

export const StakeholderTable = ({
  stakeholders,
  onEdit,
  onDelete,
}: StakeholderTable) => {
    if (stakeholders.length === 0) {
        return <div className="empty-state">No stakeholders found.</div>
    }
    return (
      <table className="stakeholder-table">
        <thead>
          <th>Name</th>
          <th>Role</th>
          <th>Organization</th>
          <th>Actions</th>
        </thead>
        <tbody>
          {stakeholders.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>
                <span className="badge-role">{s.role}</span>
              </td>
              <td>{s.organization}</td>
              <td className="table-actions">
                <button className="btn edit" onClick={() => onEdit(s.id)}>
                  Edit
                </button>
                <button className="btn delete" onClick={() => onDelete(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
};