
function DecisionCard({ title, value, description, icon }) {
  return (
    <div className="decision-card">
      <div className="decision-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value ?? "—"}</h3>
        <small>{description}</small>
      </div>
    </div>
  );
}

export default DecisionCard;
