'use client';

import { FormEvent, useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';

interface Props {
  onAdd: (data: { name: string; quantity: number; unit: string; lowStockThreshold: number }) => Promise<void>;
  onCancel: () => void;
}

const unitOptions = [
  { value: 'pcs', label: 'pcs' }, { value: 'kg',  label: 'kg'  },
  { value: 'L',   label: 'L'   }, { value: 'g',   label: 'g'   },
  { value: 'dz',  label: 'dz'  },
];

export default function AddItemForm({ onAdd, onCancel }: Props) {
  const [name,      setName]      = useState('');
  const [quantity,  setQuantity]  = useState('0');
  const [unit,      setUnit]      = useState('pcs');
  const [threshold, setThreshold] = useState('1');
  const [saving,    setSaving]    = useState(false);
  const [error,     setError]     = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError('Name is required.'); return; }
    setError('');
    setSaving(true);
    try {
      await onAdd({ name: name.trim(), quantity: parseFloat(quantity) || 0, unit, lowStockThreshold: parseFloat(threshold) || 1 });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add item.');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 pt-1">
      <Input label="Item Name" id="inv-name" placeholder="e.g. Rice" value={name} onChange={e => setName(e.target.value)} autoFocus />
      <div className="grid grid-cols-2 gap-3">
        <Input label="Initial Qty" id="inv-qty" type="number" inputMode="decimal" min="0" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <Select label="Unit" id="inv-unit" options={unitOptions} value={unit} onChange={e => setUnit(e.target.value)} />
      </div>
      <Input label="Low Stock Alert (qty)" id="inv-threshold" type="number" inputMode="decimal" min="0" value={threshold} onChange={e => setThreshold(e.target.value)} />
      {error && (
        <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">{error}</p>
      )}
      <div className="flex gap-2 pt-1">
        <Button type="submit" loading={saving} className="flex-1">Add Item</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
