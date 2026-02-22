'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Layers,
  Zap,
  Award,
  Building2,
  Users,
  Tag,
  UserCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react';

const sidebarLinks = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/projects', label: 'Projects', icon: Layers },
  { href: '/dashboard/skills', label: 'Skills', icon: Zap },
  { href: '/dashboard/certifications', label: 'Certifications', icon: Award },
  { href: '/dashboard/companies', label: 'Companies', icon: Building2 },
  { href: '/dashboard/clients', label: 'Clients', icon: Users },
  { href: '/dashboard/categories', label: 'Categories', icon: Tag },
  { href: '/dashboard/profile', label: 'Profile', icon: UserCircle },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (!isLoading && !isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-[260px] bg-white dark:bg-surface-900 border-r border-surface-200/80 dark:border-surface-800 fixed top-16 bottom-0">
        <div className="flex-1 py-5 px-3 overflow-y-auto">
          <div className="px-3 mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-surface-400 dark:text-surface-500">
              Management
            </p>
          </div>
          <nav className="space-y-0.5">
            {sidebarLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/dashboard' &&
                  pathname.startsWith(link.href));
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 relative',
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400 shadow-sm shadow-brand-500/5'
                      : 'text-surface-500 hover:bg-surface-50 hover:text-surface-900 dark:text-surface-400 dark:hover:bg-surface-800/50 dark:hover:text-white'
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-brand-600 dark:bg-brand-400" />
                  )}
                  <Icon size={17} className={cn(
                    'shrink-0 transition-colors',
                    isActive
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-surface-400 group-hover:text-surface-600 dark:group-hover:text-surface-300'
                  )} />
                  {link.label}
                  {isActive && (
                    <ChevronRight size={14} className="ml-auto text-brand-400 dark:text-brand-500" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card */}
        <div className="p-3 border-t border-surface-100 dark:border-surface-800">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-xs font-bold text-white shadow-md shadow-brand-500/25">
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-surface-900 dark:text-white truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[11px] text-surface-400 truncate">{user?.email}</p>
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-surface-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Nav */}
      <div className="lg:hidden fixed top-16 left-0 right-0 z-30 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-200/60 dark:border-surface-800 overflow-x-auto">
        <div className="flex gap-1 px-4 py-2">
          {sidebarLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== '/dashboard' && pathname.startsWith(link.href));
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-400 shadow-sm'
                    : 'text-surface-400 hover:bg-surface-100 hover:text-surface-700 dark:hover:bg-surface-800 dark:hover:text-surface-300'
                )}
              >
                <Icon size={14} />
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:ml-[260px] pt-12 lg:pt-0">
        <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
