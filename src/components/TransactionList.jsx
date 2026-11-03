import { getCategory } from '../lib/categories.js';
import { money, prettyDate } from '../lib/format.js';

export default function TransactionList({ items, onEdit, onDelete, compact = false }) {
  if (!items.length) return <div className="empty">No transactions to show.</div>;
  return (
    <ul className="tx-list">
      {items.map((t) => {
        const cat = getCategory(t.category);
        return (
          <li key={t.id} className="tx">
            <span className="tx-dot" style={{ background: cat.color + '22', color: cat.color }}>
              {cat.label.charAt(0)}
            </span>
            <div className="tx-main">
              <span className="tx-title">{t.description}</span>
              <span className="tx-meta">
                {cat.label} · {prettyDate(t.date)}
                {t.notes ? ` · ${t.notes}` : ''}
              </span>
            </div>
            <span className={`tx-amount ${t.type === 'income' ? 'pos' : 'neg'}`}>
              {t.type === 'income' ? '+' : '−'}
              {money(t.amount)}
            </span>
            {!compact && (
              <span className="tx-actions">
                <button className="icon-btn" onClick={() => onEdit(t)} aria-label="Edit">✎</button>
                <button
                  className="icon-btn danger"
                  onClick={() => window.confirm(`Delete "${t.description}"?`) && onDelete(t.id)}
                  aria-label="Delete"
                >
                  🗑
                </button>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
