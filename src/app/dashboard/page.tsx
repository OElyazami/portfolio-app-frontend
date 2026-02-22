'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/components/providers/AuthProvider';
import Link from 'next/link';
import {
  Layers,
  Zap,
  Award,
  Building2,
  Users,
  Tag,
  Star,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface DashboardStats {
  projects: number;
  skills: number;
  certifications: number;
  companies: number;
  clients: number;
  categories: number;
}

const statConfig = [
  {
    key: 'projects' as const,
    label: 'Projects',
    icon: Layers,
    href: '/dashboard/projects',
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-500/10 dark:bg-blue-500/15',
    text: 'text-blue-600 dark:text-blue-400',
    ring: 'ring-blue-500/20',
  },
  {
    key: 'skills' as const,
    label: 'Skills',
    icon: Zap,
    href: '/dashboard/skills',
    gradient: 'from-emerald-500 to-green-400',
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    text: 'text-emerald-600 dark:text-emerald-400',
    ring: 'ring-emerald-500/20',
  },
  {
    key: 'certifications' as const,
    label: 'Certifications',
    icon: Award,
    href: '/dashboard/certifications',
    gradient: 'from-amber-500 to-yellow-400',
    bg: 'bg-amber-500/10 dark:bg-amber-500/15',
    text: 'text-amber-600 dark:text-amber-400',
    ring: 'ring-amber-500/20',
  },
  {
    key: 'companies' as const,
    label: 'Companies',
    icon: Building2,
    href: '/dashboard/companies',
    gradient: 'from-purple-500 to-violet-400',
    bg: 'bg-purple-500/10 dark:bg-purple-500/15',
    text: 'text-purple-600 dark:text-purple-400',
    ring: 'ring-purple-500/20',
  },
  {
    key: 'clients' as const,
    label: 'Clients',
    icon: Users,
    href: '/dashboard/clients',
    gradient: 'from-pink-500 to-rose-400',
    bg: 'bg-pink-500/10 dark:bg-pink-500/15',
    text: 'text-pink-600 dark:text-pink-400',
    ring: 'ring-pink-500/20',
  },
  {
    key: 'categories' as const,
    label: 'Categories',
    icon: Tag,
    href: '/dashboard/categories',
    gradient: 'from-orange-500 to-amber-400',
    bg: 'bg-orange-500/10 dark:bg-orange-500/15',
    text: 'text-orange-600 dark:text-orange-400',
    ring: 'ring-orange-500/20',
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    const [projRes, skillRes, certRes, compRes, clientRes, catRes] =
      await Promise.all([
        api.projects.myProjects(),
        api.skills.list(),
        api.certifications.list(),
        api.companies.list(),
        api.clients.list(),
        api.categories.list(),
      ]);

    const count = (res: { success: boolean; content: unknown }) => {
      if (res.success && Array.isArray(res.content)) return res.content.length;
      return 0;
    };

    setStats({
      projects: count(projRes as never),
      skills: count(skillRes as never),
      certifications: count(certRes as never),
      companies: count(compRes as never),
      clients: count(clientRes as never),
      categories: count(catRes as never),
    });

    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const total = stats
    ? stats.projects + stats.skills + stats.certifications + stats.companies + stats.clients + stats.categories
    : 0;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-purple-800 p-6 sm:p-8">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute -left-8 -bottom-8 w-48 h-48 bg-purple-400/10 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-brand-200" />
              <span className="text-sm font-medium text-brand-200">Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Welcome back, {user?.firstName}!
            </h1>
            <p className="text-brand-200/80 mt-1.5 text-[15px]">
              You have <span className="text-white font-semibold">{total}</span> items across your portfolio
            </p>
          </div>

          <Link
            href="/dashboard/profile"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-sm font-medium text-white transition-all duration-200 shrink-0 group"
          >
            <Star size={15} />
            Edit Profile
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl border border-surface-200 dark:border-surface-700/50 bg-white dark:bg-surface-800/50 p-5">
              <Skeleton className="h-10 w-10 rounded-xl mb-4" />
              <Skeleton className="h-8 w-16 mb-1.5" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {statConfig.map((stat) => {
            const Icon = stat.icon;
            const value = stats ? stats[stat.key] : 0;
            return (
              <Link key={stat.key} href={stat.href} className="group">
                <div className="relative overflow-hidden rounded-2xl border border-surface-200/80 dark:border-surface-700/50 bg-white dark:bg-surface-800/50 p-5 transition-all duration-300 hover:shadow-lg hover:shadow-surface-900/5 dark:hover:shadow-surface-950/20 hover:-translate-y-0.5 hover:border-surface-300 dark:hover:border-surface-600">
                  {/* Subtle gradient bg on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.03] dark:group-hover:opacity-[0.06] transition-opacity duration-300`} />

                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${stat.bg} ${stat.text} mb-4 ring-1 ${stat.ring} transition-transform duration-300 group-hover:scale-110`}>
                      <Icon size={20} />
                    </div>
                    <p className="text-3xl font-extrabold text-surface-900 dark:text-white tracking-tight">
                      {value}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-surface-500 dark:text-surface-400 font-medium">
                        {stat.label}
                      </p>
                      <ArrowRight size={14} className="text-surface-300 dark:text-surface-600 transition-all duration-200 group-hover:text-surface-500 dark:group-hover:text-surface-400 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="text-base font-semibold text-surface-900 dark:text-white mb-3 flex items-center gap-2">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'New Project', desc: 'Add a project to your portfolio', href: '/dashboard/projects', icon: Layers, gradient: 'from-blue-500 to-cyan-500' },
            { label: 'New Skill', desc: 'Add a skill or technology', href: '/dashboard/skills', icon: Zap, gradient: 'from-emerald-500 to-green-500' },
            { label: 'New Certification', desc: 'Add a certification', href: '/dashboard/certifications', icon: Award, gradient: 'from-amber-500 to-yellow-500' },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className="group flex items-center gap-4 p-4 rounded-xl border border-surface-200/80 dark:border-surface-700/50 bg-white dark:bg-surface-800/50 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md hover:shadow-brand-500/5 transition-all duration-200"
              >
                <div className={`shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center text-white shadow-lg transition-transform duration-200 group-hover:scale-110`}>
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">
                    {action.label}
                  </p>
                  <p className="text-xs text-surface-400 dark:text-surface-500 truncate">
                    {action.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
