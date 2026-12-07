
function Topbar({ activePage, user }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">
          BATTERY INTELLIGENCE PLATFORM
        </p>

        <h1>{activePage}</h1>

        <p className="subtitle">
          Monitor battery performance and lifecycle insights.
        </p>
      </div>

      <div className="profile">
        <div className="profile-avatar">
          {(user?.email || "U").charAt(0).toUpperCase()}
        </div>

        <div>
          <strong>{user?.email || "User"}</strong>
          <small>Authenticated User</small>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
