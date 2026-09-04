import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { FormErrors, Stakeholder, StakeholderFormValues } from "../types";

interface StakeholderFormProps {
  data?: Stakeholder | Partial<Stakeholder> | null;
  onSave: (data: Omit<Stakeholder, "id">) => Promise<void>;
  onCancel: () => void;
}

const initialValues: StakeholderFormValues = {
  name: "",
  email: "",
  role: "",
  organization: "",
  influence: "Low",
};

export const StakeholderForm = ({
  data,
  onSave,
  onCancel,
}: StakeholderFormProps) => {
  const [errors, setErrors] = useState<FormErrors>({});
  const [values, setValues] = useState<StakeholderFormValues>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (data) {
      setValues({ ...initialValues, ...data });
    } else {
      setValues(initialValues);
    }
  }, [data]);

  const handleClear = () => {
    setValues(initialValues);
    setErrors({});
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof StakeholderFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!values.name.trim()) newErrors.name = "Name is required";

    if (!values.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!values.email.includes("@")) {
      newErrors.email = "Email must contain @ symbol";
    }

    if (!values.role.trim()) newErrors.role = "Role is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const submitForm = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await onSave(values);
    } catch (err) {
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="from-container">
      <form onSubmit={submitForm} className="stakeholder-form" noValidate>
        <h3>{data?.id ? "Edit Stakeholder" : "Add New Stakeholder"}</h3>
        <div className="form-group">
          <label htmlFor="name">
            Enter name <span className="req">*</span>
          </label>
          <input
            type="text"
            name="name"
            id="name"
            onChange={handleChange}
            value={values.name}
            className={errors.name ? "error-input" : ""}
          />
          {errors.name && (
            <span className="error-msg" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Enter email <span className="req">*</span>
          </label>
          <input
            type="email"
            name="email"
            id="email"
            onChange={handleChange}
            value={values.email}
            className={errors.email ? "error-input" : ""}
            placeholder="example@gmail.com"
          />
          {errors.email && (
            <span className="error-msg" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="role">
            Role <span className="req">*</span>
          </label>
          <select
            name="role"
            id="role"
            value={values.role}
            onChange={handleChange}
          >
            <option value="">Select a role</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="Manager">Manager</option>
            <option value="Client">Client</option>
          </select>
          {errors.role && (
            <span className="error-msg" role="alert">
              {errors.role}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="influence">Influence</label>
          <select
            id="influence"
            name="influence"
            value={values.influence}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="organization">Organization</label>
          <input
            type="text"
            name="organization"
            id="Oorganization"
            onChange={handleChange}
            value={values.organization}
          />
        </div>

        <div className="form-action">
          <button type="submit" className="btn submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving" : "Save"}
          </button>
          <button type="button" onClick={handleClear} className="btn clear">
            Clear
          </button>
          <button type="button" onClick={onCancel} className="btn cencel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
