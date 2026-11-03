import { useEffect, useState } from 'react';
import { categoriesFor } from '../lib/categories.js';
import { todayISO } from '../lib/format.js';

const blank = () => ({
  type: 'expense',
  amount: '',
  description: '',
  category: 'food',
  date: todayISO(),
  notes: '',
});

export default function TransactionForm({ editing, onSubmit, onClose }) {
  const [form, setForm] = useState(blank());
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editing ? { ...editing, amount: String(editing.amount) } : blank());
    setErrors({});
  }, [editing]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const setType = (type) =>
    setForm((f) => ({ ...f, type, category: categoriesFor(type)[0].id }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    const amount = parseFloat(form.amount);
    if (!form.description.trim()) errs.description = 'Add a short description';
    if (!amount || amount <= 0) errs.amount = 'Enter an amount greater than 0';
    if (!form.date) errs.date = 'Pick a date';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({
      type: form.type,
      amount: Math.round(amount * 100) / 100,
      description: form.description.trim(),
      category: form.category,
      date: form.date,
      notes: form.notes.trim(),
    });
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} noValidate>
        <div className="modal-head">
          <h2>{editing ? 'Edit transaction' : 'Add transaction'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="segmented">
          <button type="button" className={form.type === 'expense' ? 'on expense' : ''} onClick={() => setType('expense')}>
            Expense
          </button>
          <button type="button" className={form.type === 'income' ? 'on income' : ''} onClick={() => setType('income')}>
            Income
          </button>
        </div>

        <label className="field">
          <span className="field-label">Amount</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => set('amount', e.target.value)}
            autoFocus
          />
          {errors.amount && <span className="error">{errors.amount}</span>}
        </label>

        <label className="field">
          <span className="field-label">Description</span>
          <input
            type="text"
            placeholder="e.g. Groceries, Salary…"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
          />
          {errors.description && <span className="error">{errors.description}</span>}
        </label>

        <div className="row2">
          <label className="field">
            <span className="field-label">Category</span>
            <select value={form.category} onChange={(e) => set('category', e.target.value)}>
              {categoriesFor(form.type).map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="field-label">Date</span>
            <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
            {errors.date && <span className="error">{errors.date}</span>}
          </label>
        </div>

        <label className="field">
          <span className="field-label">Notes (optional)</span>
          <input type="text" value={form.notes} onChange={(e) => set('notes', e.target.value)} />
        </label>

        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">{editing ? 'Save changes' : 'Add transaction'}</button>
        </div>
      </form>
    </div>
  );
}
