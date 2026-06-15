'use client';

import { FormEvent, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { toInputDate } from '@/lib/utils';
import { EXPENSE_CATEGORIES, type ExpenseCategory } from '@/types';

interface Props {
  onAdd: (data: {
    itemName: string; price: number; category: ExpenseCategory;
    quantity: number; unit: string; date: string; notes?: string;
  }) => Promise<void>;
}

const categoryOptions = EXPENSE_CATEGORIES.map(c => ({ value: c, label: c }));
const unitOptions = [
  { value: 'pcs', label: 'pcs' }, { value: 'kg',  label: 'kg'  },
  { value: 'L',   label: 'L'   }, { value: 'g',   label: 'g'   },
  { value: 'dz',  label: 'dz'  },
];
const DEFAULT = { itemName: '', price: '', category: 'Bazaar' as ExpenseCategory, quantity: '1', unit: 'pcs', date: toInputDate(), notes: '' };

export default function ExpenseForm({ onAdd }: Props) {
  const [form, setForm]     = useState(DEFAULT);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState('');

  const set = (field: string, val: string) => setForm(prev => ({ ...prev, [field]: val }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.itemName.trim()) { setError('Item name is required.'); return; }
    const price = parseFloat(form.price);
    if (isNaN(price) || price <= 0) { setError('Enter a valid price.'); return; }
    setError('');
    setSaving(true);
    try {
      await onAdd({ itemName: form.itemName.trim(), price, category: form.category, quantity: parseFloat(form.quantity) || 1, unit: form.unit, date: form.date, notes: form.notes.trim() || undefined });
      setForm({ ...DEFAULT, date: form.date, category: form.category });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add expense.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <div className="h-8 w-8 rounded-lg bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-base">💸</div>
        <h2 className="text-sm font-semibold text-slate-200">Add Expense</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input label="Item Name" id="itemName" placeholder="e.g. Rice, Bus fare…" value={form.itemName} onChange={e => set('itemName', e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Price (৳)" id="price" type="number" inputMode="decimal" placeholder="0" min="0" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} />
          <Select label="Category" id="category" options={categoryOptions} value={form.category} onChange={e => set('category', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Quantity" id="quantity" type="number" inputMode="decimal" min="0" step="0.1" value={form.quantity} onChange={e => set('quantity', e.target.value)} />
          <Select label="Unit" id="unit" options={unitOptions} value={form.unit} onChange={e => set('unit', e.target.value)} />
        </div>
        <Input label="Date" id="date" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
        <Input label="Notes (optional)" id="notes" placeholder="Any extra detail…" value={form.notes} onChange={e => set('notes', e.target.value)} />
        {error && (
          <div className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <Button type="submit" loading={saving} className="w-full mt-1">
          + Add Expense
        </Button>
      </form>
    </Card>
  );
}
