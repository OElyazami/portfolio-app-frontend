'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Settings, UserPlus, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await register(form);
    if (result.success) {
      router.push('/dashboard');
    } else {
      setError(result.error || 'Registration failed');
    }

    setIsSubmitting(false);
  };

  const updateField = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-purple-700 via-brand-700 to-brand-800 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-400/10 rounded-full translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-purple-300/10 rounded-full translate-y-1/2 blur-3xl" />
        
        <div className="relative flex flex-col justify-center px-12 xl:px-16 z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <Settings size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">Portfolio Manager</span>
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-5">
            Start building<br />
            <span className="text-purple-200">your portfolio.</span>
          </h1>
          <p className="text-purple-200/80 text-lg leading-relaxed max-w-md mb-12">
            Create an account and take full control of your professional presence in minutes.
          </p>

          <div className="relative p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
            <Sparkles size={18} className="text-purple-200 mb-3" />
            <p className="text-white font-medium mb-1">Everything in one place</p>
            <p className="text-white/60 text-sm leading-relaxed">
              Projects, skills, certifications, companies, clients — all managed from a single, beautiful dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white dark:bg-surface-950">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
              <Settings size={17} />
            </div>
            <span className="text-lg font-bold text-surface-900 dark:text-white">Portfolio Manager</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-surface-900 dark:text-white">
              Create an account
            </h2>
            <p className="text-surface-500 dark:text-surface-400 mt-1.5 text-[15px]">
              Get started with portfolio management
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/15 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <Input
                id="firstName"
                label="First Name"
                placeholder="John"
                value={form.firstName}
                onChange={updateField('firstName')}
                required
              />
              <Input
                id="lastName"
                label="Last Name"
                placeholder="Doe"
                value={form.lastName}
                onChange={updateField('lastName')}
                required
              />
            </div>
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={updateField('email')}
              required
            />
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="Min 8 characters"
              value={form.password}
              onChange={updateField('password')}
              required
            />
            <Button
              type="submit"
              variant="primary"
              className="w-full h-11"
              isLoading={isSubmitting}
            >
              <UserPlus size={16} />
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-surface-500 mt-8">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-brand-600 hover:text-brand-700 dark:text-brand-400 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
