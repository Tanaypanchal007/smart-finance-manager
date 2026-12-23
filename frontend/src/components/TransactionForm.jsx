import { useState } from "react";

const categories = ["Food", "Transport", "Shopping", "Bills", "Health", "Salary", "Freelance", "Other"];

export default function TransactionForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: initial?.title || "",
    amount: initial?.amount || "",
    type: initial?.type || "expense",
    category: initial?.category || "Food",
    date: initial?.date ? initial.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    note: initial?.note || ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSave({ ...form, amount: Number(form.amount) });
    } catch (err) {
      setError(err.response?.data?.message || "Could not save transaction");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-stack" onSubmit={submit}>
      <label>Transaction name<input name="title" value={form.title} onChange={change} required maxLength="100" placeholder="e.g. Monthly salary" /></label>
      <div className="form-grid">
        <label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} required /></label>
        <label>Type<select name="type" value={form.type} onChange={change}><option value="expense">Expense</option><option value="income">Income</option></select></label>
      </div>
      <div className="form-grid">
        <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Date<input name="date" type="date" value={form.date} onChange={change} required /></label>
      </div>
      <label>Note (optional)<textarea name="note" value={form.note} onChange={change} rows="2" maxLength="300" placeholder="Add a note..." /></label>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="button secondary" onClick={onCancel}>Cancel</button>
        <button className="button primary" disabled={saving}>{saving ? "Saving..." : "Save transaction"}</button>
      </div>
    </form>
  );
}
