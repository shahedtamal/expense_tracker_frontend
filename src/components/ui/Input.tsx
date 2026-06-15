import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(
          'h-10 w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 text-sm text-slate-100',
          'placeholder:text-slate-500',
          'focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50',
          'transition-all duration-200',
          error && 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30',
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  ),
);

Input.displayName = 'Input';
export default Input;
