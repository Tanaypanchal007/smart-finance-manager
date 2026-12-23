import { useState } from "react";
import { Bell, Search, Menu } from "lucide-react";
import { useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";

export default function App() {
  const { user, loading, logout } = useAuth();
  const [page, setPage] = useState("overview");
  const [refreshKey, setRefreshKey] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  if (loading) return <div className="loading-screen">Loading Moneta...</div>;
  if (!user) return <AuthPage />;

  function changePage(nextPage) {
    setPage(nextPage);
    setRefreshKey(value => value + 1);
    setMobileMenu(false);
  }

  return <div className="app-shell">
    <div className={mobileMenu ? "sidebar-mobile open" : "sidebar-mobile"}><Sidebar page={page} setPage={changePage} user={user} logout={logout} /></div>
    <div className="desktop-sidebar"><Sidebar page={page} setPage={changePage} user={user} logout={logout} /></div>
    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={20} /></button>
        <div className="breadcrumb">Workspace <span>/</span> <strong>{page.charAt(0).toUpperCase() + page.slice(1)}</strong></div>
        <div className="topbar-right"><div className="topbar-date">{new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="avatar">{user.name.charAt(0).toUpperCase()}</div></div>
      </header>
      <Dashboard page={page} refreshKey={refreshKey} onRefresh={next => { if (next) setPage(next); setRefreshKey(value => value + 1); }} />
    </main>
  </div>;
}
