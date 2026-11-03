export const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP'];

let currency = 'INR';
try {
  currency = localStorage.getItem('spendwise.currency') || 'INR';
} catch {
  /* storage unavailable */
}

export const getCurrency = () => currency;

export const setCurrency = (c) => {
  currency = c;
  try {
    localStorage.setItem('spendwise.currency', c);
  } catch {
    /* ignore */
  }
};

export const money = (n) =>
  new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'INR' ? 0 : 2,
  }).format(n);

export const todayISO = () => new Date().toLocaleDateString('en-CA');

export const prettyDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export const monthLabel = (key) => {
  if (key === 'all') return 'All time';
  const [y, m] = key.split('-');
  return new Date(Number(y), Number(m) - 1, 1).toLocaleString('en', {
    month: 'long',
    year: 'numeric',
  });
};
