import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className,
  id,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-[13px] font-semibold text-surface-600 dark:text-surface-400 mb-0.5"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'w-full rounded-xl border border-surface-200 bg-surface-50/50 px-3.5 py-2.5 text-sm text-surface-900 placeholder-surface-400 transition-all duration-200',
          'hover:border-surface-300 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/15',
          'dark:border-surface-700 dark:bg-surface-800/50 dark:text-white dark:placeholder-surface-500 dark:hover:border-surface-600 dark:focus:border-brand-400 dark:focus:bg-surface-800 dark:focus:ring-brand-400/15',
          error && 'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500/15 dark:border-red-700 dark:bg-red-900/10',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-red-500 inline-block" />{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-surface-400">{helperText}</p>
      )}
    </div>
  );
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  className,
  id,
  ...props
}: TextareaProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-[13px] font-semibold text-surface-600 dark:text-surface-400 mb-0.5"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          'w-full rounded-xl border border-surface-200 bg-surface-50/50 px-3.5 py-2.5 text-sm text-surface-900 placeholder-surface-400 transition-all duration-200 min-h-[100px] resize-y',
          'hover:border-surface-300 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/15',
          'dark:border-surface-700 dark:bg-surface-800/50 dark:text-white dark:placeholder-surface-500 dark:hover:border-surface-600 dark:focus:border-brand-400 dark:focus:bg-surface-800 dark:focus:ring-brand-400/15',
          error && 'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500/15 dark:border-red-700 dark:bg-red-900/10',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-red-500 inline-block" />{error}</p>}
    </div>
  );
}
