
import { useEffect, useState } from "react";
import {
  getDashboardSummary,
  getBatteries,
} from "../services/api";

import StatCard from "../components/StatCard";
import DecisionCard from "../components/DecisionCard";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [batteries, setBatteries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setError("");

        const [summaryData, batteryData] = await Promise.all([
          getDashboardSummary(),
          getBatteries(),
        ]);

        setSummary(summaryData);
        setBatteries(Array.isArray(batteryData) ? batteryData : []);
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="page-message">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="page-error">{error}</div>;
  }

  const decisions = summary?.decisions || {};

  return (
    <div className="dashboard-page">

      {/* Welcome Banner */}
      <section className="dashboard-welcome">
        <div className="welcome-content">
          <span className="welcome-tag">SMART BATTERY MONITORING</span>
          <h2>Make every battery count.</h2>
          <p>
            Track battery health, understand performance,
            and explore second-life opportunities.
          </p>
        </div>

        <div className="welcome-battery-icon">🔋</div>
      </section>

      {/* Statistics */}
      <section className="stats-grid dashboard-stats">
        <StatCard
          label="Total Batteries"
          value={summary?.battery_count ?? "N/A"}
          note="Registered batteries"
          icon="🔋"
          color="blue"
        />

        <StatCard
          label="Average Battery Health"
          value={
            summary?.average_soh != null
              ? `${Number(summary.average_soh).toFixed(1)}%`
              : "N/A"
          }
          note="Backend analytics"
          icon="💚"
          color="green"
        />

        <StatCard
          label="Unread Alerts"
          value={summary?.unread_alert_count ?? "N/A"}
          note="Backend alert records"
          icon="🔔"
          color="orange"
        />

        <StatCard
          label="EV Decisions"
          value={decisions.EV ?? 0}
          note="Backend decisions"
          icon="🚗"
          color="purple"
        />
      </section>

      {/* Lifecycle Decisions */}
      <section className="panel dashboard-section">
        <div className="panel-header">
          <div>
            <h2>Lifecycle Decisions</h2>
            <p>Battery recommendations returned by the backend.</p>
          </div>
        </div>

        <div className="decision-grid">
          <DecisionCard
            title="Electric Vehicle"
            value={decisions.EV ?? 0}
            description="Electric vehicle decisions"
            icon="🚗"
          />

          <DecisionCard
            title="Solar Storage"
            value={decisions.SOLAR_STORAGE ?? 0}
            description="Solar energy storage decisions"
            icon="☀️"
          />

          <DecisionCard
            title="UPS"
            value={decisions.UPS ?? 0}
            description="Backup power decisions"
            icon="⚡"
          />

          <DecisionCard
            title="Recycling"
            value={decisions.RECYCLING ?? 0}
            description="Recycling decisions"
            icon="♻️"
          />
        </div>
      </section>

      {/* Battery Overview */}
      <section className="panel dashboard-section">
        <div className="panel-header">
          <div>
            <h2>Battery Overview</h2>
            <p>Registered battery records from the backend.</p>
          </div>

          <span className="battery-count-badge">
            {batteries.length} Batteries
          </span>
        </div>

        {batteries.length === 0 ? (
          <div className="empty-state">
            <h3>No batteries available</h3>
            <p>Registered batteries will appear here.</p>
          </div>
        ) : (
          <div className="dashboard-battery-grid">
            {batteries.map((battery) => (
              <div className="dashboard-battery-card" key={battery.id}>
                <div className="dashboard-battery-top">
                  <div className="dashboard-battery-icon">🔋</div>
                  <span className="battery-status">
                    {battery.status || "N/A"}
                  </span>
                </div>

                <h3>{battery.battery_id}</h3>

                <p>
                  {battery.battery_type || "Battery type not available"}
                </p>

                <div className="dashboard-battery-info">
                  <span>Manufacturer</span>
                  <strong>{battery.manufacturer || "N/A"}</strong>
                </div>

                <div className="dashboard-battery-info">
                  <span>Capacity</span>
                  <strong>
                    {battery.capacity != null
                      ? `${battery.capacity} Ah`
                      : "N/A"}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default Dashboard;
