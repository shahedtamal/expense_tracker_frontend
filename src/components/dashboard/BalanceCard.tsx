'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import type { Profile } from '@/types';

interface Props {
  profile: Profile;
  onUpdateBalance: (amount: number) => Promise<void>;
}

export default function BalanceCard({ profile, onUpdateBalance }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue]     = useState(String(profile.bankBalance));
  const [saving, setSaving]   = useState(false);

  const save = async () => {
    const amount = parseFloat(value);
    if (isNaN(amount) || amount < 0) return;
    setSaving(true);
    try { await onUpdateBalance(amount); setEditing(false); }
    finally { setSaving(false); }
  };

  const isPositive = profile.remainingBalance >= 0;
  const spentPct   = profile.bankBalance > 0
    ? Math.min((profile.totalExpenses / profile.bankBalance) * 100, 100)
    : 0;

  return (
    <div className="card-gradient rounded-2xl p-5 relative overflow-hidden">
      {/* decorative blobs */}
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-indigo-500/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative">
        {/* header */}
        <div className="flex items-start justify-between mb-1">
          <p className="text-xs font-semibold text-indigo-300/70 uppercase tracking-widest">Bank Balance</p>
          {!editing && (
            <button
              onClick={() => { setValue(String(profile.bankBalance)); setEditing(true); }}
              className="text-xs text-indigo-300/60 hover:text-indigo-300 transition-colors px-2 py-0.5 rounded-lg border border-indigo-400/20 hover:border-indigo-400/40 cursor-pointer"
            >
              Edit
            </button>
          )}
        </div>

        {/* balance */}
        {editing ? (
          <div className="flex items-center gap-2 mt-2 mb-4">
            <input
              type="number"
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false); }}
              autoFocus
              className="w-40 h-10 rounded-xl bg-white/10 border border-white/20 px-3 text-white text-xl font-bold focus:outline-none focus:border-indigo-400"
            />
            <Button size="sm" loading={saving} onClick={save} className="bg-white/15 hover:bg-white/25 text-white border border-white/20 shadow-none">
              Save
            </Button>
            <button onClick={() => setEditing(false)} className="text-white/50 hover:text-white/80 transition-colors cursor-pointer text-sm">✕</button>
          </div>
        ) : (
          <button
            onClick={() => { setValue(String(profile.bankBalance)); setEditing(true); }}
            className="text-4xl font-bold text-white mt-1 mb-4 block cursor-pointer hover:opacity-80 transition-opacity text-left"
          >
            {formatCurrency(profile.bankBalance)}
          </button>
        )}

        {/* progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-indigo-200/50 mb-1.5">
            <span>Spent this month</span>
            <span>{Math.round(spentPct)}%</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${spentPct}%`,
                background: spentPct > 85
                  ? 'linear-gradient(90deg, #f43f5e, #fb7185)'
                  : 'linear-gradient(90deg, #818cf8, #34d399)',
              }}
            />
          </div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/8 rounded-xl p-3 border border-white/6">
            <p className="text-indigo-200/60 text-xs mb-1">Spent</p>
            <p className="text-white font-bold text-lg">{formatCurrency(profile.totalExpenses)}</p>
          </div>
          <div className={`rounded-xl p-3 border ${isPositive ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20'}`}>
            <p className={`text-xs mb-1 ${isPositive ? 'text-emerald-300/70' : 'text-rose-300/70'}`}>Remaining</p>
            <p className={`font-bold text-lg ${isPositive ? 'text-emerald-300' : 'text-rose-400'}`}>
              {formatCurrency(profile.remainingBalance)}
            </p>
          </div>
        </div>

        <p className="text-indigo-200/40 text-xs mt-3 text-center">{profile.month}</p>
      </div>
    </div>
  );
}
