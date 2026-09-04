import { useState, useEffect, useCallback } from "react";
import type { Stakeholder, Status } from "./types";
import { stakeholderApi } from "./api/stakeholderApi";
import { Toolbar } from "./components/Toolbar";
import { StakeholderForm } from "./components/StakeholderForm";
import { StakeholderList } from "./components/StakeholderList";

export const MiniProjectPage = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<Stakeholder[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [influenceFilter, setInfluenceFilter] = useState("all");

  const [editingData, setEditingData] = useState<
    Stakeholder | Partial<Stakeholder> | null
  >(null);

  const loadData = useCallback(async () => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await stakeholderApi.list();

      setData(response);
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");

      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("An unexpected error occurred");
      }
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const simulateErrorAndReload = () => {
    stakeholderApi.failNextRequest();
    loadData();
  };

  const filtered = data.filter((d) => {
    const searchLower = search.toLowerCase();
    const matchSearch =
      d.name.toLowerCase().includes(searchLower) ||
      d.organization.toLowerCase().includes(searchLower);
    const matchRole = roleFilter === "all" || d.role === roleFilter;
    const matchInfluence =
      influenceFilter === "all" || d.influence === influenceFilter;

    return matchSearch && matchRole && matchInfluence;
  });

  const handleSave = async (formData: Omit<Stakeholder, "id">) => {
    try {
      if (editingData && "id" in editingData && editingData.id) {
        await stakeholderApi.update(editingData.id, formData);
      } else {
        await stakeholderApi.create(formData);
      }

      setEditingData(null);
      loadData();
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(`Save failed: ${err.message}`);
      } else {
        alert("Save failed with unknown error.");
      }
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await stakeholderApi.remove(id);
      await loadData();
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(`Delede failed: ${err.message}`);
      } else {
        alert("Delede failed with unknown error.");
      }
    }
  };

  return (
    <div className="mini-project-wrapper">
      <header className="mini-header">
        <h1>Stakeholders</h1>
        <div className="mini-header-controls">
          <button className="btn add" onClick={() => setEditingData({})}>
            Add New
          </button>
          <button className="btn api-error" onClick={simulateErrorAndReload}>
            Simulate next error
          </button>
        </div>
      </header>

      <Toolbar
        search={search}
        onSearchChange={setSearch}
        roleFilter={roleFilter}
        onRoleChange={setRoleFilter}
        influenceFilter={influenceFilter}
        onInfluenceChange={setInfluenceFilter}
      />

      {editingData !== null && (
        <StakeholderForm
          data={editingData}
          onSave={handleSave}
          onCancel={() => setEditingData(null)}
        />
      )}

      {status === "loading" && (
        <div className="state-box loading">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      )}

      {status === "error" && (
        <div className="state-box error">
          <p>
            <strong>Failed to load data:</strong> {errorMessage}
          </p>
          <button onClick={loadData} className="btn retry">
            Retry
          </button>
        </div>
      )}

      {status === "success" && (
        <StakeholderList
          stakeholders={filtered}
          onEdit={setEditingData}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};
