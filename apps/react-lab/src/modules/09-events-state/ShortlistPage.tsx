import { useState } from "react";
import { initialStakeholders } from "./data";
import type { Stakeholder } from "./types";
import { StakeholderRow } from "./StakeholderRow";

export const ShortlistPage = () => {
  const [stakeholders, setStakeholders] =
    useState<Stakeholder[]>(initialStakeholders);
  const [newName, setNewName] = useState("");

  const handleAdd = () => {
    const name = newName.trim();
    if (!name) return;

    const newStakeholder: Stakeholder = {
      id: crypto.randomUUID(),
      name: name,
      selected: false,
    };

    setStakeholders([...stakeholders, newStakeholder]);
    setNewName("");
  };

  const handleRemove = (id: string) => {
    setStakeholders(stakeholders.filter((s) => s.id !== id));
  };

  const handleReset = () => {
    setStakeholders(initialStakeholders);
    setNewName("");
  };

  const handleToggle = (id: string) => {
    setStakeholders(
      stakeholders.map((s) =>
        s.id === id ? { ...s, selected: !s.selected } : s,
      ),
    );
  };

  const selectedCount = stakeholders.filter((s) => s.selected).length;
  const count = stakeholders.length;

  return (
    <div className="shortlist-page">
      <h1>Short List</h1>
      <div className="shortlist-header">
        <div className="counter">
          Selected:{" "}
          <strong>
            {selectedCount} / {count}
          </strong>
        </div>

        <div className="btn-reset" onClick={handleReset}>
          Reset
        </div>
      </div>

      <div className="add-block">
        <input
          type="text"
          placeholder="New stakeholder name..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button className="btn add" onClick={handleAdd}>
          Add
        </button>
      </div>

      <ul className="shortlist">
        {stakeholders.map((s) => (
          <StakeholderRow
            key={s.id}
            stakeholder={s}
            onToggle={handleToggle}
            onRemove={handleRemove}
          />
        ))}
        {count === 0 && <li className="empty-state">List is empty</li>}
      </ul>
    </div>
  );
};
