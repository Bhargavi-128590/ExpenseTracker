export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food & Dining', color: '#f97316' },
  { id: 'transport', label: 'Transport', color: '#3b82f6' },
  { id: 'housing', label: 'Housing & Rent', color: '#8b5cf6' },
  { id: 'utilities', label: 'Utilities & Bills', color: '#06b6d4' },
  { id: 'shopping', label: 'Shopping', color: '#ec4899' },
  { id: 'health', label: 'Health', color: '#10b981' },
  { id: 'entertainment', label: 'Entertainment', color: '#eab308' },
  { id: 'education', label: 'Education', color: '#6366f1' },
  { id: 'other', label: 'Other', color: '#94a3b8' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary', color: '#22c55e' },
  { id: 'freelance', label: 'Freelance', color: '#14b8a6' },
  { id: 'investments', label: 'Investments', color: '#0ea5e9' },
  { id: 'gift', label: 'Gift', color: '#f43f5e' },
  { id: 'other-income', label: 'Other income', color: '#84cc16' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const getCategory = (id) =>
  ALL_CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#94a3b8' };

export const categoriesFor = (type) =>
  type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
