import { useState, useEffect } from "react";
import type { Stakeholder, Status } from "./types";

export const AsyncStakeholderPage = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<Stakeholder[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  const [fetchRequest, setFetchRequest] = useState<{
    url: string;
    timestamp: number;
  } | null>(null);

  useEffect(() => {
    if (!fetchRequest) return;

    const controller = new AbortController();
    const { signal } = controller; // деструктуризація об'єкта

    const loadData = async () => {
      setStatus("loading");
      setErrorMessage("");

      try {
        const response = await fetch(fetchRequest.url, { signal });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result: Stakeholder[] = await response.json();
        setData(result);
        setStatus("success");
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") {
          console.log("Fetch aborted");
          return;
        }

        setStatus("error");

        if (err instanceof Error) {
          setErrorMessage(err.message);
        } else {
          setErrorMessage("An unexpected error occurred");
        }
      }
    };

    loadData();

    return () => {
      controller.abort();
    };
  }, [fetchRequest]);

  const loadData = () =>
    setFetchRequest({ url: "/stakeholders.json", timestamp: Date.now() });
  const loadEmpty = () =>
    setFetchRequest({ url: "/empty.json", timestamp: Date.now() });
  const simulateError = () =>
    setFetchRequest({
      url: "/invalid-api-endpoint.json",
      timestamp: Date.now(),
    });

  const handleRetry = () => {
    if (fetchRequest) {
      setFetchRequest({ ...fetchRequest, timestamp: Date.now() });
    }
  };

  const count = data.length;

  return (
    <div className="async-page">
      <h1>Async stakeholder API</h1>

      <div className="api-controls">
        <button onClick={loadData} className="btn api-success">
          Load Data
        </button>
        <button onClick={loadEmpty} className="btn api-empty">
          Load Empty
        </button>
        <button onClick={simulateError} className="btn api-error">
          Simulate error
        </button>
      </div>

      <div className="api-content">
        {status === "idle" && (
          <div className="state-box idle">
            <p>Please click on a button above.</p>
          </div>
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
            <button onClick={handleRetry} className="btn retry">
              Retry
            </button>
          </div>
        )}

        {status === "success" && count === 0 && (
          <div className="state-box empty-state">
            <p>No stakeholders found</p>
          </div>
        )}

        {status === "success" && count !== 0 && (
          <div className="success-wrapper">
            <div className="summary-count">
              Total loaded: <strong>{count}</strong> stakeholders
            </div>
            <ul className="async-list">
              {data.map((s) => (
                <li key={s.id} className="async-item">
                  <div className="item-main">
                    <h3>{s.name}</h3>
                    <span className="item-role">{s.role}</span>
                  </div>
                  <div className="item-organization">{s.organization}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
