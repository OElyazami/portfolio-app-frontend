'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Profile } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/components/providers/AuthProvider';
import { UserCircle, Save, CheckCircle } from 'lucide-react';

export default function DashboardProfilePage() {
  const { user, refreshUser } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    bio: '',
    avatarImage: '',
    website: '',
    address: '',
    contactEmail: '',
    mobileNumber: '',
    landLineNumber: '',
    linkedinUrl: '',
    githubUrl: '',
  });

  const fetchProfile = useCallback(async () => {
    const res = await api.profile.me();
    if (res.success && res.content) {
      const p = res.content as Profile;
      setProfile(p);
      setForm({
        firstName: p.firstName || '',
        lastName: p.lastName || '',
        jobTitle: p.jobTitle || '',
        bio: p.bio || '',
        avatarImage: p.avatarImage || '',
        website: p.website || '',
        address: p.address || '',
        contactEmail: p.contactEmail || '',
        mobileNumber: p.mobileNumber || '',
        landLineNumber: p.landLineNumber || '',
        linkedinUrl: p.linkedinUrl || '',
        githubUrl: p.githubUrl || '',
      });
    } else {
      // No profile yet, prefill from user
      setForm((prev) => ({
        ...prev,
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        contactEmail: user?.email || '',
      }));
    }
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    const res = profile
      ? await api.profile.update(form)
      : await api.profile.create(form);
    console.log(res)
    if (res.success) {
      setSuccess('Profile saved successfully!');
      setProfile(res.content as Profile);
      // refreshUser();
      // setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(!res.success ? res.content.message || 'Failed to save profile' : 'Failed');
    }

    setIsSubmitting(false);
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  if (isLoading) {
    return (
      <div>
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-5 w-64 mb-8" />
        <Card className="p-6">
          <div className="space-y-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Profile</h1>
        <p className="text-surface-500 dark:text-surface-400 text-sm mt-1">
          {profile ? 'Update your public profile information' : 'Create your public profile'}
        </p>
      </div>

      {success && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-600 text-sm dark:bg-emerald-900/20 dark:text-emerald-400 flex items-center gap-2">
          <CheckCircle size={16} />
          {success}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal */}
          <div>
            <h2 className="text-sm font-semibold text-surface-900 dark:text-white uppercase tracking-wider mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input id="firstName" label="First Name" value={form.firstName} onChange={update('firstName')} required />
              <Input id="lastName" label="Last Name" value={form.lastName} onChange={update('lastName')} required />
              <Input id="jobTitle" label="Job Title" value={form.jobTitle} onChange={update('jobTitle')} placeholder="e.g. Full-Stack Developer" />
              <Input id="avatarImage" label="Avatar URL" type="url" value={form.avatarImage} onChange={update('avatarImage')} />
            </div>
            <div className="mt-4">
              <Textarea id="bio" label="Bio" value={form.bio} onChange={update('bio')} placeholder="Tell visitors about yourself..." />
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold text-surface-900 dark:text-white uppercase tracking-wider mb-4">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input id="contactEmail" label="Contact Email" type="email" value={form.contactEmail} onChange={update('contactEmail')} />
              <Input id="mobileNumber" label="Mobile Number" value={form.mobileNumber} onChange={update('mobileNumber')} />
              <Input id="landLineNumber" label="Landline" value={form.landLineNumber} onChange={update('landLineNumber')} />
              <Input id="address" label="Address" value={form.address} onChange={update('address')} />
            </div>
          </div>

          {/* Links */}
          <div>
            <h2 className="text-sm font-semibold text-surface-900 dark:text-white uppercase tracking-wider mb-4">
              Links
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input id="website" label="Website" type="url" value={form.website} onChange={update('website')} />
              <Input id="linkedinUrl" label="LinkedIn URL" type="url" value={form.linkedinUrl} onChange={update('linkedinUrl')} />
              <Input id="githubUrl" label="GitHub URL" type="url" value={form.githubUrl} onChange={update('githubUrl')} />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button variant="primary" type="submit" isLoading={isSubmitting}>
              <Save size={16} />
              {profile ? 'Update Profile' : 'Create Profile'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
