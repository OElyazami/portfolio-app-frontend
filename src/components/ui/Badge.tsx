import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default:
      'bg-surface-100 text-surface-600 ring-surface-200/50 dark:bg-surface-700/50 dark:text-surface-300 dark:ring-surface-600/30',
    primary:
      'bg-brand-50 text-brand-700 ring-brand-200/50 dark:bg-brand-900/20 dark:text-brand-400 dark:ring-brand-700/30',
    success:
      'bg-emerald-50 text-emerald-700 ring-emerald-200/50 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-700/30',
    warning:
      'bg-amber-50 text-amber-700 ring-amber-200/50 dark:bg-amber-900/20 dark:text-amber-400 dark:ring-amber-700/30',
    danger:
      'bg-red-50 text-red-700 ring-red-200/50 dark:bg-red-900/20 dark:text-red-400 dark:ring-red-700/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg px-2 py-0.5 text-[11px] font-semibold ring-1',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
