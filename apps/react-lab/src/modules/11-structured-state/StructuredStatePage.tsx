import { useState } from "react";
import { initialStakeholders } from "./initialStakeholders";
import type { Stakeholder } from "./types";
import { Edit } from "./Edit";
import { StakeholderTable } from "./StakeholderTable";

export const StructuredStatePage = () => {
  const [data, setData] = useState<Stakeholder[]>(initialStakeholders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [editId, setEditId] = useState<string | null>(null);

  const unique_role = Array.from(new Set(data.map((d) => d.role)));

  const filteredData = data.filter((d) => {
    const searchLow = search.toLocaleLowerCase();

    const matchesSearch =
      d.name.includes(searchLow) || d.organization.includes(searchLow);

    const matchesFilter = filter === "all" || d.role === filter;

    return matchesFilter && matchesSearch;
  });

  const handleDelete = (id: string) => {
    setData(data.filter((d) => d.id !== id));
  };

  const handleSave = (
    stakeholders: Omit<Stakeholder, "id"> & { id?: string },
  ) => {
    if (stakeholders.id) {
      setData(
        data.map((d) =>
          d.id === stakeholders.id ? ({ ...d, ...data } as Stakeholder) : d,
        ),
      );
    } else {
      const newRecord: Stakeholder = {
        id: crypto.randomUUID(),
        name: stakeholders.name,
        role: stakeholders.role,
        organization: stakeholders.organization,
      };

      setData([...data, newRecord]);
    }

    setEditId(null);
  };

  const editingData = data.find((d) => d.id === editId);

  return (
    <div className="structured-page">
      <h1>Stakeholder Database</h1>

      <div className="control-panel">
        <input
          type="text"
          placeholder="Search by name or organization..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="role-select"
        >
          <option value="all">All Roles</option>
          {unique_role.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        <button
          className="btn create"
          onClick={() => setEditId("new")}
          disabled={editId !== null}
        >
          Add New
        </button>
      </div>

      {editId && (
        <Edit
          key={editId}
          initialData={editingData}
          onSave={handleSave}
          onCancel={() => setEditId(null)}
        />
      )}

      <StakeholderTable
        stakeholders={filteredData}
        onEdit={setEditId}
        onDelete={handleDelete}
      />
    </div>
  );
};
