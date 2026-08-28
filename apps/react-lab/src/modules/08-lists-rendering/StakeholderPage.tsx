import { useState } from "react";
import { stakeholders } from "./data";
import type { Stakeholder } from "./types";
import { StakeholderList } from "./StakeholderList";

export const StakeholderPage = () => {
  const [currentStakeholders, setCurrentStakeholders] =
    useState<Stakeholder[]>(stakeholders);

  return (
    <div className="page-wrapper">
      <h1>Management</h1>
      <div className="page-buttons">
        <button
          className="btn primary"
          onClick={() => setCurrentStakeholders(stakeholders)}
        >
          Show all
        </button>
        <button
          className="btn secondary"
          onClick={() => setCurrentStakeholders([])}
        >
          Show empty
        </button>
      </div>

      <StakeholderList stakeholders={currentStakeholders} />
    </div>
  );
};
