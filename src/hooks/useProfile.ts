'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { Profile } from '@/types';

export function useProfile() {
  const [data, setData]       = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await api.getProfile());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const updateBalance = async (bankBalance: number) => {
    await api.updateBalance(bankBalance);
    await load();
  };

  return { data, loading, error, refetch: load, updateBalance };
}
