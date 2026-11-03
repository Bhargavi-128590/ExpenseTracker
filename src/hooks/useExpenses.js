import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api.js';

/**
 * Loads the signed-in user's data and exposes actions.
 * Every action returns true/false and puts a readable message in `error`.
 */
export function useExpenses(user, onUnauthorized) {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handle = useCallback(
    (e) => {
      if (e.status === 401) onUnauthorized();
      else setError(e.message || 'Something went wrong');
    },
    [onUnauthorized]
  );

  const reload = useCallback(async () => {
    try {
      const [tx, b] = await Promise.all([api.listTransactions(), api.getBudgets()]);
      setTransactions(tx);
      setBudgets(b);
    } catch (e) {
      handle(e);
    } finally {
      setLoading(false);
    }
  }, [handle]);

  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setBudgets({});
      setLoading(false);
      return;
    }
    setLoading(true);
    reload();
  }, [user, reload]);

  const run = async (fn) => {
    setError('');
    try {
      await fn();
      await reload();
      return true;
    } catch (e) {
      handle(e);
      return false;
    }
  };

  const add = (data) => run(() => api.createTransaction(data));
  const edit = (id, data) => run(() => api.updateTransaction(id, data));
  const remove = (id) => run(() => api.deleteTransaction(id));
  const clearAll = () => run(() => api.clearTransactions());

  
  const saveBudget = async (categoryId, limit) => {
    setError('');
    try {
      setBudgets(await api.setBudget(categoryId, limit));
    } catch (e) {
      handle(e);
    }
  };

  return {
    transactions,
    budgets,
    loading,
    error,
    clearError: () => setError(''),
    add,
    edit,
    remove,
    clearAll,
    saveBudget,
  };
}
