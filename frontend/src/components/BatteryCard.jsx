
function BatteryCard({ battery, onSelect }) {
  return (
    <button
      type="button"
      className="battery-card"
      onClick={() => onSelect(battery.battery_id)}
    >
      <div className="battery-card-header">
        <div>
          <span className="eyebrow">BATTERY ID</span>
          <h3>{battery.battery_id}</h3>
        </div>

        <span className="battery-status">
          {battery.status || "N/A"}
        </span>
      </div>

      <div className="battery-card-details">
        <p>
          <span>Battery Type</span>
          <strong>{battery.battery_type || "N/A"}</strong>
        </p>

        <p>
          <span>Manufacturer</span>
          <strong>{battery.manufacturer || "N/A"}</strong>
        </p>

        <p>
          <span>Capacity</span>
          <strong>
            {battery.capacity != null
              ? `${battery.capacity} Ah`
              : "N/A"}
          </strong>
        </p>

        <p>
          <span>Chemistry</span>
          <strong>{battery.chemistry || "N/A"}</strong>
        </p>
      </div>

      <span className="battery-card-action">
        View battery details →
      </span>
    </button>
  );
}

export default BatteryCard;
