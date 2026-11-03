import { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Transactions from './pages/Transactions.jsx';
import Budgets from './pages/Budgets.jsx';
import Auth from './pages/Auth.jsx';
import { useExpenses } from './hooks/useExpenses.js';
import { api, tokenStore } from './lib/api.js';
import { getCurrency, setCurrency } from './lib/format.js';

const initialTheme = () => {
  try {
    const saved = localStorage.getItem('spendwise.theme');
    if (saved) return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export default function App() {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(!!tokenStore.get());
  const [bootNotice, setBootNotice] = useState('');

  const [page, setPage] = useState('dashboard');
  const [theme, setTheme] = useState(initialTheme);
  const [currency, setCurrencyState] = useState(getCurrency());
  const [modal, setModal] = useState({ open: false, editing: null });

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
    setPage('dashboard');
  }, []);

  const store = useExpenses(user, logout);

  // Restore the session from a saved token when the app opens.
  useEffect(() => {
    if (!tokenStore.get()) return;
    api
      .me()
      .then(({ user }) => setUser(user))
      .catch((e) => {
        if (e.status === 401) tokenStore.clear();
        else setBootNotice(e.message);
      })
      .finally(() => setBooting(false));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('spendwise.theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const onAuthed = ({ token, user }) => {
    tokenStore.set(token);
    setBootNotice('');
    setUser(user);
  };

  const changeCurrency = (c) => {
    setCurrency(c);
    setCurrencyState(c);
  };

  const openAdd = () => setModal({ open: true, editing: null });
  const openEdit = (t) => setModal({ open: true, editing: t });
  const closeModal = () => setModal({ open: false, editing: null });

  const submit = async (data) => {
    const ok = modal.editing ? await store.edit(modal.editing.id, data) : await store.add(data);
    if (ok) closeModal();
  };

  if (booting) return <div className="empty">Loading…</div>;
  if (!user) return <Auth onAuthed={onAuthed} notice={bootNotice} />;

  return (
    <div className="shell">
      <Sidebar
        page={page}
        onNavigate={setPage}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        currency={currency}
        onCurrency={changeCurrency}
        user={user}
        onLogout={logout}
      />

      <main className="main">
        <div className="topbar">
          <button className="btn primary" onClick={openAdd}>＋ Add transaction</button>
        </div>

        {store.error && (
          <div className="alert" role="alert">
            <span>{store.error}</span>
            <button className="icon-btn" onClick={store.clearError} aria-label="Dismiss">✕</button>
          </div>
        )}

        {store.loading ? (
          <div className="empty">Loading…</div>
        ) : page === 'dashboard' ? (
          <Dashboard transactions={store.transactions} onNavigate={setPage}  />
        ) : page === 'transactions' ? (
          <Transactions
            transactions={store.transactions}
            onEdit={openEdit}
            onDelete={store.remove}
            onClearAll={store.clearAll}
          />
        ) : (
          <Budgets transactions={store.transactions} budgets={store.budgets} onSave={store.saveBudget} />
        )}
      </main>

      {modal.open && <TransactionForm editing={modal.editing} onSubmit={submit} onClose={closeModal} />}
    </div>
  );
}
