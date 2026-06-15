import Card from '@/components/ui/Card';
import { formatCurrency, CATEGORY_BADGE, CATEGORY_BAR } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { ExpenseSummary } from '@/types';

interface Props { summary: ExpenseSummary }

export default function CategoryBreakdown({ summary }: Props) {
  if (!summary.summary.length) return null;

  return (
    <Card>
      <h2 className="text-sm font-semibold text-slate-200 mb-4">Spending by Category</h2>
      <div className="space-y-4">
        {summary.summary.map(item => {
          const pct = summary.grandTotal > 0
            ? Math.round((item.total / summary.grandTotal) * 100)
            : 0;
          return (
            <div key={item._id}>
              <div className="flex items-center justify-between mb-2">
                <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full', CATEGORY_BADGE[item._id] ?? CATEGORY_BADGE.Other)}>
                  {item._id}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">{item.count} items</span>
                  <span className="text-sm font-bold text-slate-200">{formatCurrency(item.total)}</span>
                  <span className="text-xs text-slate-600 w-8 text-right">{pct}%</span>
                </div>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={cn('h-full rounded-full transition-all duration-700', CATEGORY_BAR[item._id] ?? CATEGORY_BAR.Other)}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
