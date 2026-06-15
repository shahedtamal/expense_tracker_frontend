'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import type { InventoryItem } from '@/types';

interface Props {
  item: InventoryItem;
  onAdjust: (id: string, delta: number) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function InventoryCard({ item, onAdjust, onDelete }: Props) {
  const [adjusting, setAdjusting] = useState<'up' | 'down' | null>(null);
  const [deleting, setDeleting]   = useState(false);

  const isLow  = item.quantity <= item.lowStockThreshold;
  const isEmpty = item.quantity === 0;

  const handleAdjust = async (delta: number) => {
    setAdjusting(delta > 0 ? 'up' : 'down');
    try { await onAdjust(item._id, delta); } finally { setAdjusting(null); }
  };

  const borderColor = isEmpty
    ? 'border-rose-500/40'
    : isLow
    ? 'border-amber-500/30'
    : 'border-slate-700/60';

  const quantityColor = isEmpty
    ? 'text-rose-400'
    : isLow
    ? 'text-amber-400'
    : 'text-slate-100';

  return (
    <div className={`rounded-2xl border ${borderColor} bg-slate-900/70 backdrop-blur-sm p-4 flex flex-col gap-3 relative group`}>
      {/* delete button */}
      <button
        onClick={async () => { setDeleting(true); try { await onDelete(item._id); } finally { setDeleting(false); } }}
        disabled={deleting}
        className="absolute top-2 right-2 h-6 w-6 rounded-lg flex items-center justify-center text-slate-700 hover:text-rose-400 hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-all cursor-pointer disabled:opacity-40"
      >
        <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* name + unit */}
      <div>
        <p className="text-sm font-semibold text-slate-200 truncate pr-6">{item.name}</p>
        <p className="text-xs text-slate-600">{item.unit}</p>
      </div>

      {/* quantity */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          size="icon"
          loading={adjusting === 'down'}
          disabled={isEmpty || adjusting !== null}
          onClick={() => handleAdjust(-1)}
          className="h-10 w-10 text-xl font-bold border-slate-700 hover:border-rose-500/40 hover:text-rose-400"
        >
          −
        </Button>

        <div className="text-center">
          <p className={`text-3xl font-bold tabular-nums ${quantityColor}`}>
            {item.quantity}
          </p>
        </div>

        <Button
          variant="secondary"
          size="icon"
          loading={adjusting === 'up'}
          disabled={adjusting !== null}
          onClick={() => handleAdjust(1)}
          className="h-10 w-10 text-xl font-bold border-slate-700 hover:border-emerald-500/40 hover:text-emerald-400"
        >
          +
        </Button>
      </div>

      {/* status badge */}
      {isEmpty ? (
        <div className="text-center text-xs font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg py-1">
          Out of stock
        </div>
      ) : isLow ? (
        <div className="text-center text-xs font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg py-1">
          ⚠ Low stock
        </div>
      ) : (
        <div className="text-center text-xs text-slate-700 py-1">in stock</div>
      )}
    </div>
  );
}
