import { useMemo } from 'react';
import { EXPENSE_CATEGORIES } from '../lib/categories.js';
import { currentMonthKey, monthKey } from '../lib/calc.js';
import { money, monthLabel } from '../lib/format.js';

export default function Budgets({ transactions, budgets, onSave }) {
  const key = currentMonthKey();

  const spent = useMemo(() => {
    const map = {};
    for (const t of transactions) {
      if (t.type === 'expense' && monthKey(t.date) === key) {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    }
    return map;
  }, [transactions, key]);

  const totalBudget = Object.values(budgets).reduce((s, v) => s + v, 0);
  const totalSpent = EXPENSE_CATEGORIES.reduce((s, c) => (budgets[c.id] ? s + (spent[c.id] || 0) : s), 0);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Budgets</h1>
          <p className="muted">Monthly limits for {monthLabel(key)}</p>
        </div>
      </div>

      {totalBudget > 0 && (
        <div className="card">
          <div className="budget-top">
            <span>Budgeted categories</span>
            <strong>{money(totalSpent)} / {money(totalBudget)}</strong>
          </div>
          <Bar pct={(totalSpent / totalBudget) * 100} />
        </div>
      )}

      <div className="budget-grid">
        {EXPENSE_CATEGORIES.map((c) => {
          const limit = budgets[c.id] || 0;
          const used = spent[c.id] || 0;
          const pct = limit ? (used / limit) * 100 : 0;
          return (
            <div className="card budget" key={c.id}>
              <div className="budget-top">
                <span className="budget-name">
                  <span className="dot" style={{ background: c.color }} />
                  {c.label}
                </span>
                <span className="muted">{money(used)} spent</span>
              </div>
              {limit > 0 && <Bar pct={pct} color={c.color} />}
              {limit > 0 && (
                <span className={`budget-note ${pct > 100 ? 'neg' : ''}`}>
                  {pct > 100
                    ? `Over by ${money(used - limit)}`
                    : `${money(limit - used)} left of ${money(limit)}`}
                </span>
              )}
              <label className="field inline">
                <span className="field-label">Monthly limit</span>
                <input
                  type="number"
                  min="0"
                  placeholder="No limit"
                  defaultValue={limit || ''}
                  key={limit}
                  onBlur={(e) => onSave(c.id, parseFloat(e.target.value) || 0)}
                  onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                />
              </label>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Bar({ pct, color }) {
  const over = pct > 100;
  const warn = pct > 80 && !over;
  return (
    <div className="bar">
      <div
        className="bar-fill"
        style={{
          width: `${Math.min(pct, 100)}%`,
          background: over ? 'var(--red)' : warn ? 'var(--amber)' : color || 'var(--accent)',
        }}
      />
    </div>
  );
}
