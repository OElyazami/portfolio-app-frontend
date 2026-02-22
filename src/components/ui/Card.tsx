import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, onClick }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-surface-200/80 bg-white p-6 dark:border-surface-700/40 dark:bg-surface-800/60 shadow-sm shadow-surface-900/[0.02] dark:shadow-none',
        hover &&
          'transition-all duration-300 hover:shadow-lg hover:shadow-surface-900/5 hover:-translate-y-0.5 hover:border-surface-300 dark:hover:border-surface-600 dark:hover:shadow-surface-950/20 cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn('mb-4', className)}>{children}</div>;
}

export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        'text-lg font-bold text-surface-900 dark:text-white',
        className
      )}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'text-sm text-surface-500 dark:text-surface-400 mt-1',
        className
      )}
    >
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn(className)}>{children}</div>;
}

export function CardFooter({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mt-4 pt-4 border-t border-surface-100 dark:border-surface-700/50',
        className
      )}
    >
      {children}
    </div>
  );
}
