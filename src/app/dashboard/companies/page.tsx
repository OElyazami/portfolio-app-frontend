'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Company } from '@/lib/types';
import { CrudPage } from '@/components/dashboard/CrudPage';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Building2 } from 'lucide-react';

export default function DashboardCompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    const res = await api.companies.list();
    if (res.success) {
      setCompanies(Array.isArray(res.content) ? res.content as Company[] : []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return (
    <CrudPage<Company>
      title="Companies"
      description="Manage your work experience"
      items={companies}
      isLoading={isLoading}
      getItemId={(c) => c.id}
      getItemTitle={(c) => c.title}
      emptyIcon={<Building2 size={48} />}
      emptyMessage="No companies yet"
      onDelete={async (company) => { await api.companies.delete(company.id); await fetch(); }}
      renderItem={(company) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center overflow-hidden">
            {company.logoImage ? <img src={company.logoImage} alt="" className="w-full h-full object-cover" /> : <Building2 size={16} className="text-surface-400" />}
          </div>
          <div>
            <h3 className="font-semibold text-surface-900 dark:text-white">{company.title}</h3>
            {company.description && <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-1">{company.description}</p>}
          </div>
        </div>
      )}
      renderForm={(company, onClose, onSave) => (
        <CompanyForm company={company} onClose={onClose} onSave={() => { onSave(); fetch(); }} />
      )}
    />
  );
}

function CompanyForm({ company, onClose, onSave }: { company: Company | null; onClose: () => void; onSave: () => void }) {
  const [form, setForm] = useState({ title: company?.title || '', description: company?.description || '', logoImage: company?.logoImage || '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const res = company ? await api.companies.update(company.id, form) : await api.companies.create(form);
    if (res.success) { onSave(); } else { setError(!res.success ? res.content.message || 'Failed' : 'Failed'); }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">{error}</div>}
      <Input id="title" label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <Textarea id="description" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <Input id="logo" label="Logo Image URL" type="url" value={form.logoImage} onChange={(e) => setForm({ ...form, logoImage: e.target.value })} />
      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button variant="primary" type="submit" isLoading={isSubmitting}>{company ? 'Update' : 'Create'}</Button>
      </div>
    </form>
  );
}
