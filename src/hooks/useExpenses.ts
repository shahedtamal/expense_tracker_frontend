'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { Expense, ExpenseCategory, ExpenseSummary } from '@/types';

export function useExpenses(month?: number, year?: number) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary]   = useState<ExpenseSummary | null>(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);

  const now = new Date();
  const m   = month ?? now.getMonth() + 1;
  const y   = year  ?? now.getFullYear();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [exp, sum] = await Promise.all([
        api.getExpenses({ month: m, year: y }),
        api.getExpenseSummary(m, y),
      ]);
      setExpenses(exp);
      setSummary(sum);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }, [m, y]);

  useEffect(() => { load(); }, [load]);

  const addExpense = async (data: {
    itemName: string;
    price: number;
    category: ExpenseCategory;
    quantity?: number;
    unit?: string;
    date?: string;
    notes?: string;
  }) => {
    await api.createExpense(data);
    await load();
  };

  const deleteExpense = async (id: string) => {
    await api.deleteExpense(id);
    setExpenses(prev => prev.filter(e => e._id !== id));
    await load(); // re-fetch summary too
  };

  return { expenses, summary, loading, error, refetch: load, addExpense, deleteExpense };
}
