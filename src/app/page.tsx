'use client';

import { useProfile } from '@/hooks/useProfile';
import { useExpenses } from '@/hooks/useExpenses';
import BalanceCard from '@/components/dashboard/BalanceCard';
import CategoryBreakdown from '@/components/dashboard/CategoryBreakdown';
import RecentExpenses from '@/components/dashboard/RecentExpenses';
import ColdStartBanner from '@/components/ui/ColdStartBanner';

export default function DashboardPage() {
  const { data: profile, loading: pLoading, error: pError, updateBalance } = useProfile();
  const { expenses, summary, loading: eLoading } = useExpenses();

  if (pLoading || eLoading) return <ColdStartBanner />;

  if (pError) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-2">
          <p className="text-red-500 font-medium">Could not connect to server</p>
          <p className="text-xs text-gray-400">{pError}</p>
          <p className="text-xs text-gray-400">Make sure the backend is running.</p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4 pb-24 md:pb-6">
      <BalanceCard profile={profile} onUpdateBalance={updateBalance} />
      {summary && summary.summary.length > 0 && <CategoryBreakdown summary={summary} />}
      <RecentExpenses expenses={expenses.slice(0, 5)} />
    </div>
  );
}
