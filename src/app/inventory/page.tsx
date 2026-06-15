'use client';

import { useState } from 'react';
import { useInventory } from '@/hooks/useInventory';
import InventoryCard from '@/components/inventory/InventoryCard';
import AddItemForm from '@/components/inventory/AddItemForm';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ColdStartBanner from '@/components/ui/ColdStartBanner';

export default function InventoryPage() {
  const { items, loading, error, addItem, adjust, removeItem } = useInventory();
  const [showForm, setShowForm] = useState(false);

  if (loading) return <ColdStartBanner />;

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-2">
          <p className="text-rose-400 font-medium">Failed to load inventory</p>
          <p className="text-xs text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  const lowStockItems = items.filter(i => i.quantity <= i.lowStockThreshold && i.quantity > 0);
  const emptyItems    = items.filter(i => i.quantity === 0);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4 pb-24 md:pb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-semibold text-slate-200">Home Inventory</h1>
          <p className="text-xs text-slate-600">{items.length} items tracked</p>
        </div>
        <Button size="sm" onClick={() => setShowForm(v => !v)}>
          {showForm ? '✕ Cancel' : '+ Add Item'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-7 w-7 rounded-lg bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-sm">📦</div>
            <h2 className="text-sm font-semibold text-slate-200">New Item</h2>
          </div>
          <AddItemForm
            onAdd={async data => { await addItem(data); setShowForm(false); }}
            onCancel={() => setShowForm(false)}
          />
        </Card>
      )}

      {emptyItems.length > 0 && (
        <div className="bg-rose-500/8 border border-rose-500/20 rounded-2xl p-3 flex items-start gap-2">
          <span className="text-rose-400 mt-0.5">🚫</span>
          <div>
            <p className="text-xs font-semibold text-rose-400 mb-0.5">Out of stock</p>
            <p className="text-xs text-rose-400/70">{emptyItems.map(i => i.name).join(', ')}</p>
          </div>
        </div>
      )}

      {lowStockItems.length > 0 && (
        <div className="bg-amber-500/8 border border-amber-500/20 rounded-2xl p-3 flex items-start gap-2">
          <span className="text-amber-400 mt-0.5">⚠️</span>
          <div>
            <p className="text-xs font-semibold text-amber-400 mb-0.5">Running low</p>
            <p className="text-xs text-amber-400/70">{lowStockItems.map(i => i.name).join(', ')}</p>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-slate-400 font-medium">No items yet</p>
          <p className="text-xs text-slate-600 mt-1">Add items manually or log a Bazaar expense to auto-sync.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {items.map(item => (
            <InventoryCard key={item._id} item={item} onAdjust={adjust} onDelete={removeItem} />
          ))}
        </div>
      )}
    </div>
  );
}
