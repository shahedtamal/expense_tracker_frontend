'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { InventoryItem } from '@/types';

export function useInventory() {
  const [items, setItems]     = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await api.getInventory());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load inventory');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const addItem = async (data: {
    name: string;
    quantity?: number;
    unit?: string;
    lowStockThreshold?: number;
  }) => {
    await api.createInventoryItem(data);
    await load();
  };

  const adjust = async (id: string, delta: number) => {
    const updated = await api.adjustQuantity(id, delta);
    setItems(prev => prev.map(i => (i._id === id ? updated : i)));
  };

  const removeItem = async (id: string) => {
    await api.deleteInventoryItem(id);
    setItems(prev => prev.filter(i => i._id !== id));
  };

  return { items, loading, error, refetch: load, addItem, adjust, removeItem };
}
