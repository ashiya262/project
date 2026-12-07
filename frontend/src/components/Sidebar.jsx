
function Sidebar({ activePage, setActivePage, onLogout }) {
  const menuItems = [
    ["▦", "Dashboard"],
    ["▤", "Battery Inventory"],
    ["⌁", "Analytics"],
    ["◷", "Battery History"],
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">⚡</div>
        <div>
          <h2>BatteryIQ</h2>
          <span>Lifecycle Intelligence</span>
        </div>
      </div>

      <p className="menu-label">WORKSPACE</p>

      {menuItems.map(([icon, page]) => (
        <button
          key={page}
          className={`nav-item ${activePage === page ? "active" : ""}`}
          onClick={() => setActivePage(page)}
        >
          <span>{icon}</span> {page}
        </button>
      ))}

      <div className="sidebar-bottom">
        <div className="system-status">
          <span className="status-dot" />
          <div>
            <strong>Backend Connected</strong>
            <small>Authenticated session</small>
          </div>
        </div>

        <button
          className="nav-item"
          onClick={onLogout}
          style={{ marginTop: 12 }}
        >
          <span>↪</span> Sign Out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
