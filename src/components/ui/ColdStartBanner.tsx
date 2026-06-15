'use client';

import { useEffect, useState } from 'react';
import Spinner from './Spinner';

export default function ColdStartBanner() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse" />
        <Spinner size="lg" />
      </div>
      <p className="text-sm font-medium text-slate-400">Loading your data...</p>
      {slow && (
        <div className="flex items-start gap-2 max-w-xs bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-400">
          <span className="text-base leading-none mt-0.5">☕</span>
          <p>Server is waking up from sleep (free tier). First load may take up to 30 seconds.</p>
        </div>
      )}
    </div>
  );
}
