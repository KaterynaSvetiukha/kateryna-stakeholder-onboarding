interface ToolbarProps {
  search: string;
  onSearchChange: (val: string) => void;
  roleFilter: string;
  onRoleChange: (val: string) => void;
  influenceFilter: string;
  onInfluenceChange: (val: string) => void;
}

export const Toolbar = ({
  search,
  onSearchChange,
  roleFilter,
  onRoleChange,
  influenceFilter,
  onInfluenceChange,
}: ToolbarProps) => {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Search by name or organisation.."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select value={roleFilter} onChange={(e) => onRoleChange(e.target.value)}>
        <option value="all">All Roles</option>
        <option value="Manager">Manager</option>
        <option value="Developer">Developer</option>
        <option value="Designer">Designer</option>
        <option value="Client">Client</option>
      </select>

      <select
        value={influenceFilter}
        onChange={(e) => onInfluenceChange(e.target.value)}
      >
        <option value="all">All Influence</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
    </div>
  );
};
