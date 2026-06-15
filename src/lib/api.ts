import type { Expense, ExpenseCategory, ExpenseSummary, InventoryItem, Profile } from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { message?: string }).message ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  // Profile
  getProfile: () =>
    req<Profile>('/api/profile'),
  updateBalance: (bankBalance: number) =>
    req<{ bankBalance: number }>('/api/profile/balance', {
      method: 'PUT',
      body: JSON.stringify({ bankBalance }),
    }),

  // Expenses
  getExpenses: (params?: { month?: number; year?: number; category?: string }) => {
    const q = new URLSearchParams();
    if (params?.month)    q.set('month',    String(params.month));
    if (params?.year)     q.set('year',     String(params.year));
    if (params?.category) q.set('category', params.category);
    return req<Expense[]>(`/api/expenses?${q}`);
  },
  getExpenseSummary: (month?: number, year?: number) => {
    const q = new URLSearchParams();
    if (month) q.set('month', String(month));
    if (year)  q.set('year',  String(year));
    return req<ExpenseSummary>(`/api/expenses/summary?${q}`);
  },
  createExpense: (data: {
    itemName: string;
    price: number;
    category: ExpenseCategory;
    quantity?: number;
    unit?: string;
    date?: string;
    notes?: string;
  }) =>
    req<Expense>('/api/expenses', { method: 'POST', body: JSON.stringify(data) }),
  deleteExpense: (id: string) =>
    req<{ message: string }>(`/api/expenses/${id}`, { method: 'DELETE' }),

  // Inventory
  getInventory: () =>
    req<InventoryItem[]>('/api/inventory'),
  createInventoryItem: (data: {
    name: string;
    quantity?: number;
    unit?: string;
    lowStockThreshold?: number;
  }) =>
    req<InventoryItem>('/api/inventory', { method: 'POST', body: JSON.stringify(data) }),
  adjustQuantity: (id: string, delta: number) =>
    req<InventoryItem>(`/api/inventory/${id}/adjust`, {
      method: 'PATCH',
      body: JSON.stringify({ delta }),
    }),
  deleteInventoryItem: (id: string) =>
    req<{ message: string }>(`/api/inventory/${id}`, { method: 'DELETE' }),
};
