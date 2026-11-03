import { getCategory } from './categories.js';

export const monthKey = (iso) => iso.slice(0, 7);

const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

export const currentMonthKey = () => keyOf(new Date());

export function summarize(txs) {
  let income = 0;
  let expense = 0;
  for (const t of txs) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense };
}

export function byCategory(txs) {
  const map = new Map();
  for (const t of txs) {
    if (t.type !== 'expense') continue;
    map.set(t.category, (map.get(t.category) || 0) + t.amount);
  }
  return [...map.entries()]
    .map(([id, value]) => {
      const c = getCategory(id);
      return { id, label: c.label, color: c.color, value };
    })
    .sort((a, b) => b.value - a.value);
}

export function monthlySeries(txs, count = 6) {
  const now = new Date();
  const out = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = keyOf(d);
    const inMonth = txs.filter((t) => monthKey(t.date) === key);
    const { income, expense } = summarize(inMonth);
    out.push({ key, label: d.toLocaleString('en', { month: 'short' }), income, expense });
  }
  return out;
}

export function availableMonths(txs) {
  const set = new Set(txs.map((t) => monthKey(t.date)));
  set.add(currentMonthKey());
  return [...set].sort().reverse();
}

export function toCSV(txs) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const header = ['Date', 'Type', 'Category', 'Description', 'Amount', 'Notes'];
  const rows = txs.map((t) =>
    [t.date, t.type, getCategory(t.category).label, t.description, t.amount, t.notes].map(esc).join(',')
  );
  return [header.join(','), ...rows].join('\n');
}
