import { useMemo, useState } from 'react';
import TransactionList from '../components/TransactionList.jsx';
import { ALL_CATEGORIES } from '../lib/categories.js';
import { availableMonths, monthKey, toCSV } from '../lib/calc.js';
import { monthLabel } from '../lib/format.js';

export default function Transactions({ transactions, onEdit, onDelete, onClearAll }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [category, setCategory] = useState('all');
  const [month, setMonth] = useState('all');

  const months = useMemo(() => availableMonths(transactions), [transactions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return transactions.filter(
      (t) =>
        (type === 'all' || t.type === type) &&
        (category === 'all' || t.category === category) &&
        (month === 'all' || monthKey(t.date) === month) &&
        (!q || t.description.toLowerCase().includes(q) || (t.notes || '').toLowerCase().includes(q))
    );
  }, [transactions, query, type, category, month]);

  const exportCSV = () => {
    const blob = new Blob([toCSV(filtered)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spendwise-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Transactions</h1>
          <p className="muted">{filtered.length} of {transactions.length} shown</p>
        </div>
        <div className="head-actions">
          <button className="btn ghost" onClick={exportCSV} disabled={!filtered.length}>⬇ Export CSV</button>
          <button
            className="btn ghost danger-text"
            disabled={!transactions.length}
            onClick={() => window.confirm('Delete ALL transactions? This cannot be undone.') && onClearAll()}
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="card filters">
        <input
          type="search"
          placeholder="Search description or notes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All types</option>
          <option value="expense">Expenses</option>
          <option value="income">Income</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="all">All months</option>
          {months.map((m) => (
            <option key={m} value={m}>{monthLabel(m)}</option>
          ))}
        </select>
      </div>

      <section className="card">
        <TransactionList items={filtered} onEdit={onEdit} onDelete={onDelete} />
      </section>
    </>
  );
}
