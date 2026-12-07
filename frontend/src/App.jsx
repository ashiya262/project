
import { useEffect, useState } from "react";

import "./App.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BatteryInventory from "./pages/BatteryInventory";
import Analytics from "./pages/Analytics";
import BatteryHistory from "./pages/BatteryHistory";

import {
  getCurrentUser,
  logoutUser,
} from "./services/api";

function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("Dashboard");
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setCheckingAuth(false);
      }
    }

    checkSession();
  }, []);

  async function handleLogin() {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setActivePage("Dashboard");
    } catch {
      setUser(null);
    }
  }

  function handleLogout() {
    logoutUser();
    setUser(null);
    setActivePage("Dashboard");
  }

  function renderPage() {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Battery Inventory":
        return <BatteryInventory />;

      case "Analytics":
        return <Analytics />;

      case "Battery History":
        return <BatteryHistory />;

      default:
        return <Dashboard />;
    }
  }

  if (checkingAuth) {
    return (
      <div className="app-loading">
        Checking authentication...
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
      />

      <main className="main-content">
        <Topbar
          activePage={activePage}
          user={user}
        />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
