import { StakeholderForm } from "./StakeholderForm";

export const StakeholderFormPage = () => {
  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h3>Add Stakeholder</h3>
        <p>
          Please fill out the form below. All fields marked with * are required.
        </p>
      </div>
      <StakeholderForm />
    </div>
  );
};
