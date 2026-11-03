import { useState } from 'react';
import { api } from '../lib/api.js';

export default function Auth({ onAuthed, notice }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const isRegister = mode === 'register';

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const result = isRegister
        ? await api.register({ name: form.name, email: form.email, password: form.password })
        : await api.login({ email: form.email, password: form.password });
      onAuthed(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand">
          <span className="brand-logo">₹</span>
          <span>SpendWise</span>
        </div>
        <h2>{isRegister ? 'Create your account' : 'Welcome back'}</h2>
        <p className="muted">
          {isRegister ? 'Start tracking your money in a minute.' : 'Sign in to see your dashboard.'}
        </p>

        {notice && <div className="alert">{notice}</div>}
        {error && <div className="alert">{error}</div>}

        {isRegister && (
          <label className="field">
            <span className="field-label">Name</span>
            <input
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              autoComplete="name"
              required
            />
          </label>
        )}

        <label className="field">
          <span className="field-label">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          <span className="field-label">Password{isRegister ? ' (min 8 characters)' : ''}</span>
          <input
            type="password"
            value={form.password}
            onChange={(e) => set('password', e.target.value)}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={isRegister ? 8 : undefined}
            required
          />
        </label>

        <button className="btn primary full" disabled={busy}>
          {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
        </button>

        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : 'New here?'}{' '}
          <button
            type="button"
            className="link"
            onClick={() => {
              setMode(isRegister ? 'login' : 'register');
              setError('');
            }}
          >
            {isRegister ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </form>
    </div>
  );
}
