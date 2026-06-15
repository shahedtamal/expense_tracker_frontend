import { SelectHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, className, id, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        className={cn(
          'h-10 w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 text-sm text-slate-100',
          'focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50',
          'transition-all duration-200 appearance-none cursor-pointer',
          className,
        )}
        {...props}
      >
        {options.map(o => (
          <option key={o.value} value={o.value} className="bg-slate-800">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  ),
);

Select.displayName = 'Select';
export default Select;
