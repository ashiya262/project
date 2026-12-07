
function StatCard({ label, value, note, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <p>{label}</p>

      <h2>{value}</h2>

      <span>{note}</span>
    </div>
  );
}

export default StatCard;
