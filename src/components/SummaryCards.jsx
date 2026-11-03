import { money } from '../lib/format.js';

export default function SummaryCards({ summary }) {
  const rate = summary.income > 0 ? Math.round(((summary.income - summary.expense) / summary.income) * 100) : null;
  return (
    <div className="cards">
      <div className="card stat">
        <span className="stat-label">Balance</span>
        <span className={`stat-value ${summary.balance < 0 ? 'neg' : ''}`}>{money(summary.balance)}</span>
        {rate !== null && <span className="stat-sub">Savings rate {rate}%</span>}
      </div>
      <div className="card stat">
        <span className="stat-label">Income</span>
        <span className="stat-value pos">{money(summary.income)}</span>
      </div>
      <div className="card stat">
        <span className="stat-label">Expenses</span>
        <span className="stat-value neg">{money(summary.expense)}</span>
      </div>
    </div>
  );
}
