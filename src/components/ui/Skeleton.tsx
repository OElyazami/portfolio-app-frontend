import React from 'react';
import { cn } from '@/lib/utils';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-surface-200/70 dark:bg-surface-700/50',
        className
      )}
    />
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700/50 dark:bg-surface-800/50">
      <Skeleton className="h-48 w-full rounded-xl mb-4" />
      <Skeleton className="h-6 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <div className="flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
    </div>
  );
}

export function SkillCardSkeleton() {
  return (
    <div className="rounded-2xl border border-surface-200 bg-white p-5 dark:border-surface-700/50 dark:bg-surface-800/50">
      <Skeleton className="h-10 w-10 rounded-lg mb-3" />
      <Skeleton className="h-5 w-24 mb-2" />
      <Skeleton className="h-4 w-16" />
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Skeleton className="h-32 w-32 rounded-full" />
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-4 w-64" />
      <Skeleton className="h-4 w-56" />
    </div>
  );
}
