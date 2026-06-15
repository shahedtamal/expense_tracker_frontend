'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { formatCurrency, formatDate, CATEGORY_BADGE } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { Expense, ExpenseSummary } from '@/types';

interface Props {
  expenses: Expense[];
  summary: ExpenseSummary | null;
  onDelete: (id: string) => Promise<void>;
}

export default function ExpenseList({ expenses, summary, onDelete }: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try { await onDelete(id); } finally { setDeletingId(null); }
  };

  return (
    <Card padding={false}>
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-sm">📋</div>
          <h2 className="text-sm font-semibold text-slate-200">This Month</h2>
        </div>
        {summary && (
          <span className="text-sm font-bold text-indigo-400">
            {formatCurrency(summary.grandTotal)}
          </span>
        )}
      </div>

      {expenses.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="text-3xl mb-2">🧾</p>
          <p className="text-sm text-slate-500">No expenses logged yet.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-800/50">
          {expenses.map(e => (
            <li key={e._id} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800/30 transition-colors group">
              <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full shrink-0', CATEGORY_BADGE[e.category] ?? CATEGORY_BADGE.Other)}>
                {e.category}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{e.itemName}</p>
                <p className="text-xs text-slate-600">{e.quantity} {e.unit} · {formatDate(e.date)}</p>
              </div>
              <span className="text-sm font-bold text-slate-200 shrink-0">{formatCurrency(e.price)}</span>
              <Button
                variant="ghost"
                size="icon"
                loading={deletingId === e._id}
                onClick={() => handleDelete(e._id)}
                className="text-slate-700 hover:text-rose-400 hover:bg-rose-500/10 shrink-0 opacity-0 group-hover:opacity-100 transition-all"
              >
                {deletingId !== e._id && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
