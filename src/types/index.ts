export interface Profile {
  bankBalance: number;
  totalExpenses: number;
  remainingBalance: number;
  month: string;
}

export type ExpenseCategory =
  | 'Bazaar'
  | 'Food'
  | 'Transport'
  | 'Utilities'
  | 'Entertainment'
  | 'Healthcare'
  | 'Other';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Bazaar', 'Food', 'Transport', 'Utilities', 'Entertainment', 'Healthcare', 'Other',
];

export interface Expense {
  _id: string;
  itemName: string;
  price: number;
  category: ExpenseCategory;
  quantity: number;
  unit: string;
  date: string;
  notes?: string;
  createdAt: string;
}

export interface ExpenseSummary {
  summary: Array<{ _id: string; total: number; count: number }>;
  grandTotal: number;
}

export interface InventoryItem {
  _id: string;
  name: string;
  quantity: number;
  unit: string;
  lowStockThreshold: number;
  lastRestocked?: string;
  updatedAt: string;
}
