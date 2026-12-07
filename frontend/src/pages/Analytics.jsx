
import { useEffect, useState } from "react";
import {
  getSOHAnalytics,
  getTemperatureAnalytics,
  getVoltageAnalytics,
} from "../services/api";

function Analytics() {
  const [sohData, setSohData] = useState([]);
  const [temperatureData, setTemperatureData] = useState([]);
  const [voltageData, setVoltageData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const [soh, temperature, voltage] = await Promise.all([
          getSOHAnalytics(),
          getTemperatureAnalytics(),
          getVoltageAnalytics(),
        ]);

        setSohData(soh?.data || []);
        setTemperatureData(temperature?.data || []);
        setVoltageData(voltage?.data || []);
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          "Unable to load analytics data."
        );
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, []);

  if (loading) {
    return <p className="page-message">Loading analytics...</p>;
  }

  if (error) {
    return <p className="page-error">{error}</p>;
  }

  function renderTable(title, rows, valueKey, unit) {
    return (
      <section className="panel analytics-panel">
        <div className="panel-header">
          <div>
            <h2>{title}</h2>
            <p>Readings received from the backend</p>
          </div>
        </div>

        {rows.length === 0 ? (
          <p className="empty-state">No readings available.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Battery ID</th>
                  <th>Timestamp</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item, index) => (
                  <tr key={`${item.battery_id}-${item.timestamp}-${index}`}>
                    <td>{item.battery_id}</td>
                    <td>
                      {item.timestamp
                        ? new Date(item.timestamp).toLocaleString()
                        : "N/A"}
                    </td>
                    <td>
                      {item[valueKey] != null
                        ? `${item[valueKey]} ${unit}`
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    );
  }

  return (
    <div className="analytics-page">
      {renderTable("State of Health (SOH)", sohData, "soh", "%")}
      {renderTable("Temperature Analytics", temperatureData, "temperature", "°C")}
      {renderTable("Voltage Analytics", voltageData, "voltage", "V")}
    </div>
  );
}

export default Analytics;
