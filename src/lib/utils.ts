export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCurrency(amount: number): string {
  return `৳${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });
}

export function toInputDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

export const CATEGORY_BADGE: Record<string, string> = {
  Bazaar:        'bg-emerald-100 text-emerald-800',
  Food:          'bg-orange-100 text-orange-800',
  Transport:     'bg-blue-100 text-blue-800',
  Utilities:     'bg-purple-100 text-purple-800',
  Entertainment: 'bg-pink-100 text-pink-800',
  Healthcare:    'bg-red-100 text-red-800',
  Other:         'bg-gray-100 text-gray-600',
};

export const CATEGORY_BAR: Record<string, string> = {
  Bazaar:        'bg-emerald-500',
  Food:          'bg-orange-500',
  Transport:     'bg-blue-500',
  Utilities:     'bg-purple-500',
  Entertainment: 'bg-pink-500',
  Healthcare:    'bg-red-500',
  Other:         'bg-gray-400',
};
