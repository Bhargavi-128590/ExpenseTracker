import { CURRENCIES } from '../lib/format.js';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'transactions', label: 'Transactions', icon: '💳' },
  { id: 'budgets', label: 'Budgets', icon: '🎯' },
];

export default function Sidebar({ page, onNavigate, theme, onToggleTheme, currency, onCurrency, user, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-logo">₹</span>
        <span>SpendWise</span>
      </div>

      <nav className="nav">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={`nav-item ${page === n.id ? 'active' : ''}`}
            onClick={() => onNavigate(n.id)}
          >
            <span className="nav-icon">{n.icon}</span>
            <span className="nav-label">{n.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <label className="field-label" htmlFor="currency">Currency</label>
        <select id="currency" value={currency} onChange={(e) => onCurrency(e.target.value)}>
          {CURRENCIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button className="btn ghost full" onClick={onToggleTheme}>
          {theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode'}
        </button>
        <div className="user-box">
          <div className="user-info">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <button className="btn ghost full" onClick={onLogout}>Log out</button>
        </div>
      </div>
    </aside>
  );
}
