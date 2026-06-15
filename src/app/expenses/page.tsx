'use client';

import { useExpenses } from '@/hooks/useExpenses';
import ExpenseForm from '@/components/expenses/ExpenseForm';
import ExpenseList from '@/components/expenses/ExpenseList';
import ColdStartBanner from '@/components/ui/ColdStartBanner';

export default function ExpensesPage() {
  const { expenses, summary, loading, error, addExpense, deleteExpense } = useExpenses();

  if (loading) return <ColdStartBanner />;

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-2">
          <p className="text-red-500 font-medium">Failed to load expenses</p>
          <p className="text-xs text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4 pb-24 md:pb-6">
      <ExpenseForm onAdd={addExpense} />
      <ExpenseList expenses={expenses} summary={summary} onDelete={deleteExpense} />
    </div>
  );
}
