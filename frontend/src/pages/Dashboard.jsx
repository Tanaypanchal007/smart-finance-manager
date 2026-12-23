import { useEffect, useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Plus, TrendingUp, Wallet, ReceiptText } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import API from "../services/api";
import Modal from "../components/Modal";
import TransactionForm from "../components/TransactionForm";

const currency = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value || 0);
const COLORS = ["#8b7cf6", "#37c9a5", "#e7a85b", "#5c9cf5", "#e879a8", "#7e8b9f"];

export default function Dashboard({ page, refreshKey, onRefresh }) {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const [summaryRes, transactionRes, budgetRes] = await Promise.all([
        API.get("/transactions/summary"),
        API.get("/transactions?limit=100"),
        API.get("/budgets")
      ]);
      setSummary(summaryRes.data.summary);
      setTransactions(transactionRes.data.transactions);
      setBudgets(budgetRes.data.budgets);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load().catch(console.error); }, [refreshKey]);

  const trendData = useMemo(() => summary?.categories || [], [summary]);
  const totalBudget = budgets.reduce((sum, item) => sum + item.limit, 0);
  const totalSpent = budgets.reduce((sum, item) => sum + item.spent, 0);

  async function saveTransaction(data) {
    await API.post("/transactions", data);
    setModal(false);
    await load();
    onRefresh();
  }

  if (loading && !summary) return <div className="loading-state">Preparing your financial overview...</div>;

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><p className="muted-label">YOUR FINANCES</p><h1>{page === "overview" ? "Overview" : page === "transactions" ? "Transactions" : "Budgets"}</h1><p className="subtle">Here's what's happening with your money this month.</p></div>
        <button className="button primary" onClick={() => setModal(true)}><Plus size={17} /> Add transaction</button>
      </div>

      {page === "overview" && <>
        <div className="stat-grid">
          <article className="stat-card featured"><div className="stat-top"><span>Total balance</span><Wallet size={18} /></div><strong>{currency(summary?.balance)}</strong><small>Income minus expenses this month</small><div className="stat-watermark">₹</div></article>
          <article className="stat-card"><div className="stat-top"><span>Total income</span><span className="stat-icon green"><ArrowDownLeft size={18} /></span></div><strong>{currency(summary?.income)}</strong><small className="positive"><TrendingUp size={13} /> {summary?.incomeCount || 0} income entries</small></article>
          <article className="stat-card"><div className="stat-top"><span>Total expenses</span><span className="stat-icon coral"><ArrowUpRight size={18} /></span></div><strong>{currency(summary?.expense)}</strong><small>{summary?.expenseCount || 0} expense entries</small></article>
          <article className="stat-card"><div className="stat-top"><span>Budget used</span><span className="stat-icon violet"><ReceiptText size={18} /></span></div><strong>{totalBudget ? `${Math.round(totalSpent / totalBudget * 100)}%` : "—"}</strong><small>{currency(totalSpent)} of {currency(totalBudget)}</small></article>
        </div>
        <div className="content-grid">
          <section className="panel category-panel">
            <div className="panel-heading"><div><h3>Spending by category</h3><p>Where your money went this month</p></div></div>
            {trendData.length ? <div className="chart-layout"><div className="donut-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={trendData} dataKey="total" nameKey="_id" innerRadius={63} outerRadius={88} paddingAngle={4}>{trendData.map((item, index) => <Cell key={item._id} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip formatter={value => currency(value)} contentStyle={{ background: "#171e31", border: "1px solid #2a344b", borderRadius: 10 }} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{currency(summary?.expense)}</strong><span>Total spent</span></div></div><div className="legend-list">{trendData.map((item, index) => <div className="legend-row" key={item._id}><span className="legend-dot" style={{ background: COLORS[index % COLORS.length] }}></span><span>{item._id}</span><strong>{currency(item.total)}</strong></div>)}</div></div> : <div className="empty-state">Add expenses to see your category breakdown.</div>}
          </section>
          <section className="panel budget-panel">
            <div className="panel-heading"><div><h3>Monthly budgets</h3><p>Your spending limits at a glance</p></div><button className="text-button" onClick={() => onRefresh("budgets")}>View all</button></div>
            {budgets.length ? budgets.slice(0, 4).map(item => <div className="budget-item" key={item._id}><div className="budget-label"><strong>{item.category}</strong><span>{currency(item.spent)} / {currency(item.limit)}</span></div><div className="progress-track"><div className={`progress-fill ${item.percentage > 85 ? "warning" : ""}`} style={{ width: `${item.percentage}%` }} /></div></div>) : <div className="empty-state">No budgets yet. Set a limit to stay on track.</div>}
          </section>
        </div>
        <section className="panel transactions-panel">
          <div className="panel-heading"><div><h3>Recent transactions</h3><p>Your latest financial activity</p></div><button className="text-button" onClick={() => onRefresh("transactions")}>See all</button></div>
          <TransactionTable transactions={transactions.slice(0, 5)} />
        </section>
      </>}

      {page === "transactions" && <section className="panel transactions-panel"><div className="panel-heading"><div><h3>All transactions</h3><p>Review and manage your income and expenses</p></div></div><TransactionManager transactions={transactions} onChanged={load} /></section>}
      {page === "budgets" && <BudgetManager budgets={budgets} onChanged={load} />}
      {modal && <Modal title="Add transaction" onClose={() => setModal(false)}><TransactionForm onSave={saveTransaction} onCancel={() => setModal(false)} /></Modal>}
    </div>
  );
}

function TransactionTable({ transactions, onDelete }) {
  if (!transactions.length) return <div className="empty-state">No transactions yet. Add your first transaction.</div>;
  return <div className="table-wrap"><table><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th>{onDelete && <th></th>}</tr></thead><tbody>{transactions.map(item => <tr key={item._id}><td><div className="transaction-name"><span className={`transaction-symbol ${item.type}`}>{item.type === "income" ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}</span><div><strong>{item.title}</strong><small>{item.note || item.type}</small></div></div></td><td><span className="category-pill">{item.category}</span></td><td>{new Date(item.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td><td className={item.type === "income" ? "amount-positive" : "amount-negative"}>{item.type === "income" ? "+" : "−"}{currency(item.amount)}</td>{onDelete && <td><button className="delete-button" onClick={() => onDelete(item._id)}>Delete</button></td>}</tr>)}</tbody></table></div>;
}

function TransactionManager({ transactions, onChanged }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const filtered = transactions.filter(item => (type === "all" || item.type === type) && item.title.toLowerCase().includes(search.toLowerCase()));
  async function remove(id) {
    if (!window.confirm("Delete this transaction?")) return;
    await API.delete(`/transactions/${id}`);
    onChanged();
  }
  return <><div className="toolbar"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search transactions..." /><select value={type} onChange={e => setType(e.target.value)}><option value="all">All types</option><option value="income">Income</option><option value="expense">Expenses</option></select></div><TransactionTable transactions={filtered} onDelete={remove} /></>;
}

function BudgetManager({ budgets, onChanged }) {
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState("Food");
  const [limit, setLimit] = useState("");
  const [error, setError] = useState("");
  async function create(event) {
    event.preventDefault();
    setError("");
    try {
      await API.post("/budgets", { category, limit: Number(limit), month: new Date().toISOString().slice(0, 7) });
      setLimit("");
      setShowForm(false);
      onChanged();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create budget");
    }
  }
  async function remove(id) {
    if (!window.confirm("Delete this budget?")) return;
    await API.delete(`/budgets/${id}`);
    onChanged();
  }
  return <section className="panel budget-page"><div className="panel-heading"><div><h3>Monthly budgets</h3><p>Set category limits and keep spending in check.</p></div><button className="button primary" onClick={() => setShowForm(!showForm)}><Plus size={16} /> New budget</button></div>
    {showForm && <form className="budget-create" onSubmit={create}><select value={category} onChange={e => setCategory(e.target.value)}>{["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Other"].map(item => <option key={item}>{item}</option>)}</select><input type="number" min="1" value={limit} onChange={e => setLimit(e.target.value)} placeholder="Monthly limit (₹)" required /><button className="button primary">Save budget</button>{error && <span className="form-error">{error}</span>}</form>}
    {budgets.length ? <div className="budget-cards">{budgets.map(item => <article className="budget-card" key={item._id}><div className="budget-card-top"><span className="budget-category-icon"><Wallet size={18} /></span><button className="delete-button" onClick={() => remove(item._id)}>Remove</button></div><h3>{item.category}</h3><p>{currency(item.spent)} <span>spent of {currency(item.limit)}</span></p><div className="progress-track"><div className={`progress-fill ${item.percentage > 85 ? "warning" : ""}`} style={{ width: `${item.percentage}%` }} /></div><small>{Math.round(item.percentage)}% used · {currency(item.remaining)} remaining</small></article>)}</div> : <div className="empty-state">No budgets created for this month yet.</div>}
  </section>;
}
