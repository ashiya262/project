
import { useEffect, useState } from "react";
import { getBatteries } from "../services/api";
import BatteryCard from "../components/BatteryCard";

function BatteryInventory() {
  const [batteries, setBatteries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBattery, setSelectedBattery] = useState(null);

  async function loadBatteries() {
    try {
      setError("");
      const data = await getBatteries();
      setBatteries(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to load battery inventory."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBatteries();
  }, []);

  return (
    <div className="inventory-page">
      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Battery Inventory</h2>
            <p>View batteries registered in your system</p>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setLoading(true);
              loadBatteries();
            }}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="page-message">Loading batteries...</p>
        ) : error ? (
          <p className="page-error">{error}</p>
        ) : batteries.length === 0 ? (
          <p className="empty-state">No batteries registered yet.</p>
        ) : (
          <div className="battery-grid">
            {batteries.map((battery) => (
              <BatteryCard
                key={battery.id}
                battery={battery}
                onSelect={setSelectedBattery}
              />
            ))}
          </div>
        )}
      </section>

      {selectedBattery && (
        <div className="selected-battery">
          <span>Selected Battery:</span>
          <strong>{selectedBattery}</strong>
          <button
            type="button"
            onClick={() => setSelectedBattery(null)}
          >
            Clear selection
          </button>
        </div>
      )}
    </div>
  );
}

export default BatteryInventory;
