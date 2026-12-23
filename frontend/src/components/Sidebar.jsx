import { LayoutDashboard, ArrowLeftRight, Wallet, LogOut, CircleDollarSign } from "lucide-react";

export default function Sidebar({ page, setPage, user, logout }) {
  const links = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
    { id: "budgets", label: "Budgets", icon: Wallet }
  ];

  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><CircleDollarSign size={22} /></span><span>Moneta<span className="brand-dot">.</span></span></div>
      <p className="nav-caption">WORKSPACE</p>
      <nav>{links.map(link => {
        const Icon = link.icon;
        return <button key={link.id} className={`nav-link ${page === link.id ? "active" : ""}`} onClick={() => setPage(link.id)}><Icon size={18} />{link.label}</button>;
      })}</nav>
      <div className="sidebar-bottom">
        <div className="user-mini"><div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div><div><strong>{user?.name}</strong><span>Personal account</span></div></div>
        <button className="nav-link logout-link" onClick={logout}><LogOut size={18} />Sign out</button>
      </div>
    </aside>
  );
}
