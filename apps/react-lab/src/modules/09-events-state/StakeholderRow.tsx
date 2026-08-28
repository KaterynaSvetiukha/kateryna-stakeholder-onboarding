import type { Stakeholder } from "./types";

interface StakeholderRowProps {
    stakeholder: Stakeholder;
    onToggle: (id: string) => void;
    onRemove: (id: string) => void;
}

export const StakeholderRow = ({ stakeholder, onToggle, onRemove }: StakeholderRowProps) => {
    return (
      <li className={`shortlist-row ${stakeholder.selected ? "selected" : ""}`}>
        <span className="shortlist-name">{stakeholder.name}</span>
        <button
          className={`btn-action ${stakeholder.selected ? "select" : "unselect"}`}
          onClick={() => onToggle(stakeholder.id)}
        >
          {stakeholder.selected ? "Unselect" : "Select"}
        </button>
        <button className="btn-action remove" onClick={() => onRemove(stakeholder.id)}>Remove</button>
      </li>
    );
};