import Link from 'next/link';
import Card from '@/components/ui/Card';
import { formatCurrency, formatDate, CATEGORY_BADGE } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { Expense } from '@/types';

interface Props { expenses: Expense[] }

export default function RecentExpenses({ expenses }: Props) {
  return (
    <Card padding={false}>
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-slate-800">
        <h2 className="text-sm font-semibold text-slate-200">Recent Expenses</h2>
        <Link href="/expenses" className="text-xs text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
          View all →
        </Link>
      </div>

      {expenses.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <p className="text-2xl mb-2">💸</p>
          <p className="text-sm text-slate-500">No expenses this month yet.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-800/60">
          {expenses.map(e => (
            <li key={e._id} className="flex items-center justify-between px-4 py-3 hover:bg-slate-800/30 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full shrink-0', CATEGORY_BADGE[e.category] ?? CATEGORY_BADGE.Other)}>
                  {e.category}
                </span>
                <span className="text-sm text-slate-300 truncate">{e.itemName}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-2">
                <span className="text-xs text-slate-600">{formatDate(e.date)}</span>
                <span className="text-sm font-bold text-slate-200">{formatCurrency(e.price)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
