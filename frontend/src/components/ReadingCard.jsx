
function ReadingCard({ label, value, unit, icon }) {
  return (
    <div className="reading-card">
      <div className="reading-icon">{icon}</div>

      <span>{label}</span>

      <strong>
        {value} <small>{unit}</small>
      </strong>
    </div>
  );
}

export default ReadingCard;
