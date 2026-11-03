import { useMemo, useState } from 'react';
import SummaryCards from '../components/SummaryCards.jsx';
import { CategoryDonut, MonthlyBars } from '../components/Charts.jsx';
import TransactionList from '../components/TransactionList.jsx';
import { availableMonths, byCategory, currentMonthKey, monthlySeries, monthKey, summarize } from '../lib/calc.js';
import { monthLabel } from '../lib/format.js';

export default function Dashboard({ transactions, onNavigate }) {
  const [month, setMonth] = useState(currentMonthKey());

  const months = useMemo(() => availableMonths(transactions), [transactions]);
  const scoped = useMemo(
    () => (month === 'all' ? transactions : transactions.filter((t) => monthKey(t.date) === month)),
    [transactions, month]
  );
  const summary = useMemo(() => summarize(scoped), [scoped]);
  const categories = useMemo(() => byCategory(scoped), [scoped]);
  const series = useMemo(() => monthlySeries(transactions, 6), [transactions]);

  if (!transactions.length) {
    return (
      <div className="card empty-hero">
        <h2>Welcome to SpendWise 👋</h2>
        <p>Add your first transaction, or load six months of demo data to explore the dashboard.</p>
      </div>
    );
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Overview for {monthLabel(month)}</p>
        </div>
        <select value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Period">
          {months.map((m) => (
            <option key={m} value={m}>{monthLabel(m)}</option>
          ))}
          <option value="all">All time</option>
        </select>
      </div>

      <SummaryCards summary={summary} />

      <div className="grid2">
        <section className="card">
          <h3>Spending by category</h3>
          <CategoryDonut data={categories} />
        </section>
        <section className="card">
          <h3>Last 6 months</h3>
          <MonthlyBars data={series} />
        </section>
      </div>

      <section className="card">
        <div className="card-head">
          <h3>Recent transactions</h3>
          <button className="link" onClick={() => onNavigate('transactions')}>View all →</button>
        </div>
        <TransactionList items={scoped.slice(0, 6)} compact />
      </section>
    </>
  );
}
