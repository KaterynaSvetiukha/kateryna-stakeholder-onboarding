import { useState, type FormEvent } from "react";
import type { Stakeholder } from "./types";

interface EditProps {
  initialData?: Stakeholder;
  onSave: (data: Omit<Stakeholder, "id"> & { id?: string }) => void;
  onCancel: () => void;
}

export const Edit = ({ initialData, onSave, onCancel }: EditProps) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    role: initialData?.role || "",
    organization: initialData?.organization || "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.organization || !formData.role) {
      return;
    }

    onSave({
      id: initialData?.id,
      ...formData,
    });
  };

  return (
    <form className="stakeholder-form" onSubmit={handleSubmit}>
      <h3>{initialData ? "Edit Stakeholder" : "Create Stakeholder"}</h3>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="role">Role</label>
          <input
            type="text"
            name="role"
            id="role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="organization">Organization</label>
          <input
            type="text"
            name="organization"
            id="organization"
            value={formData.organization}
            onChange={(e) =>
              setFormData({ ...formData, organization: e.target.value })
            }
            required
          />
        </div>
      </div>

      <div className="form-action">
        <button type="submit" className="btn submit">
          Save
        </button>
        <button type="button" onClick={onCancel} className="btn cancel">
          Cancel
        </button>
      </div>
    </form>
  );
};
