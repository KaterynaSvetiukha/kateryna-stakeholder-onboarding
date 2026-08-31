import { useState, type ChangeEvent, type FormEvent } from "react";
import type { FormErrors, StakeholderFormValues } from "./types";

const initialValues: StakeholderFormValues = {
  name: "",
  email: "",
  role: "",
  influence: "",
  notes: "",
};

export const StakeholderForm = () => {
  const [errors, setErrors] = useState<FormErrors>({});
  const [values, setValues] = useState<StakeholderFormValues>(initialValues);
  const [submittedData, setSubmittedData] =
    useState<StakeholderFormValues | null>(null);

  const handleClear = () => {
    setValues(initialValues);
    setErrors({});
    setSubmittedData(null);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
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
    if (!values.influence.trim()) newErrors.influence = "Influence is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const submitForm = (e: FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmittedData(values);
      setValues(initialValues);
      setErrors({});
    } else {
      setSubmittedData(null);
    }
  };

  return (
    <div className="from-container">
      <form onSubmit={submitForm} className="stakeholder-form">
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
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
            <option value="client">Client</option>
          </select>
          {errors.role && (
            <span className="error-msg" role="alert">
              {errors.role}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="influence">
            Influence <span className="req">*</span>
          </label>
          <select
            id="influence"
            name="influence"
            value={values.influence}
            onChange={handleChange}
            className={errors.influence ? "error-input" : ""}
          >
            <option value="">Select influence level</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          {errors.influence && (
            <span className="error-msg" role="alert">
              {errors.influence}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            name="notes"
            id="notes"
            onChange={handleChange}
            value={values.notes}
            rows={3}
          />
        </div>

        <div className="form-action">
          <button type="submit" className="btn submit">
            Submit
          </button>
          <button type="button" onClick={handleClear} className="btn clear">
            Clear
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="success-summary">
          <h3>Stakeholder successfully added:</h3>
          <ul>
            <li>
              <strong>Name:</strong> {submittedData.name}
            </li>
            <li>
              <strong>Email:</strong> {submittedData.email}
            </li>
            <li>
              <strong>Role:</strong> {submittedData.role}
            </li>
            <li>
              <strong>Influence:</strong> {submittedData.influence}
            </li>
            <li>
              <strong>Notes:</strong> {submittedData.notes || <em>None</em>}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};
