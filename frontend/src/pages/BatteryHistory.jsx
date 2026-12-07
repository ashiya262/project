
import { useEffect, useState } from "react";
import { getBatteries, getBatteryHistory } from "../services/api";

function BatteryHistory() {
  const [batteries, setBatteries] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBatteries() {
      try {
        const data = await getBatteries();
        const list = Array.isArray(data) ? data : [];
        setBatteries(list);

        if (list.length > 0) {
          setSelectedId(list[0].battery_id);
        }
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          "Unable to load batteries."
        );
      }
    }

    loadBatteries();
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setHistory([]);
      return;
    }

    async function loadHistory() {
      setLoading(true);
      setError("");

      try {
        const result = await getBatteryHistory(selectedId);
        setHistory(result?.history || []);
      } catch (err) {
        setHistory([]);
        setError(
          err.response?.data?.detail ||
          "Unable to load battery history."
        );
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, [selectedId]);

  return (
    <div className="history-page">
      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Battery History</h2>
            <p>Review recorded readings for a battery</p>
          </div>
        </div>

        <label htmlFor="battery-select">Select Battery</label>
        <select
          id="battery-select"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          disabled={batteries.length === 0}
        >
          {batteries.map((battery) => (
            <option key={battery.id} value={battery.battery_id}>
              {battery.battery_id}
            </option>
          ))}
        </select>

        {batteries.length === 0 && !error && (
          <p className="empty-state">No batteries available.</p>
        )}

        {loading ? (
          <p className="page-message">Loading history...</p>
        ) : error ? (
          <p className="page-error">{error}</p>
        ) : history.length === 0 && selectedId ? (
          <p className="empty-state">No history readings available.</p>
        ) : history.length > 0 ? (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Voltage (V)</th>
                  <th>Current (A)</th>
                  <th>Temperature (°C)</th>
                  <th>Capacity</th>
                  <th>Cycle Count</th>
                  <th>SOH (%)</th>
                </tr>
              </thead>

              <tbody>
                {history.map((reading) => (
                  <tr key={reading.reading_id}>
                    <td>
                      {reading.timestamp
                        ? new Date(reading.timestamp).toLocaleString()
                        : "N/A"}
                    </td>
                    <td>{reading.voltage ?? "N/A"}</td>
                    <td>{reading.current ?? "N/A"}</td>
                    <td>{reading.temperature ?? "N/A"}</td>
                    <td>{reading.measured_capacity ?? "N/A"}</td>
                    <td>{reading.cycle_count ?? "N/A"}</td>
                    <td>{reading.soh ?? "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default BatteryHistory;
