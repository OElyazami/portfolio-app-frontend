'use client';

import { AuthProvider } from '@/components/providers/AuthProvider';
import { Navbar } from '@/components/layout/Navbar';
import { usePathname } from 'next/navigation';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register';

  return (
    <AuthProvider>
      {!isAuthPage && <Navbar />}
      <main className={!isAuthPage ? 'pt-16 sm:pt-20' : ''}>{children}</main>
    </AuthProvider>
  );
}
