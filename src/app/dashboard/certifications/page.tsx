'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Certification } from '@/lib/types';
import { CrudPage } from '@/components/dashboard/CrudPage';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Award } from 'lucide-react';

export default function DashboardCertificationsPage() {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCerts = useCallback(async () => {
    setIsLoading(true);
    const res = await api.certifications.list();
    if (res.success) {
      setCerts(Array.isArray(res.content) ? res.content as Certification[] : []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchCerts();
  }, [fetchCerts]);

  return (
    <CrudPage<Certification>
      title="Certifications"
      description="Manage your professional certifications"
      items={certs}
      isLoading={isLoading}
      getItemId={(c) => c.id}
      getItemTitle={(c) => c.title}
      emptyIcon={<Award size={48} />}
      emptyMessage="No certifications yet"
      onDelete={async (cert) => {
        await api.certifications.delete(cert.id);
        await fetchCerts();
      }}
      renderItem={(cert) => (
        <div>
          <h3 className="font-semibold text-surface-900 dark:text-white">{cert.title}</h3>
          {cert.description && (
            <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-1 mt-0.5">{cert.description}</p>
          )}
        </div>
      )}
      renderForm={(cert, onClose, onSave) => (
        <CertForm cert={cert} onClose={onClose} onSave={() => { onSave(); fetchCerts(); }} />
      )}
    />
  );
}

function CertForm({ cert, onClose, onSave }: { cert: Certification | null; onClose: () => void; onSave: () => void }) {
  const [form, setForm] = useState({ title: cert?.title || '', description: cert?.description || '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const res = cert ? await api.certifications.update(cert.id, form) : await api.certifications.create(form);
    if (res.success) { onSave(); } else { setError(!res.success ? res.content.message || 'Failed' : 'Failed'); }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">{error}</div>}
      <Input id="title" label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <Textarea id="description" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button variant="primary" type="submit" isLoading={isSubmitting}>{cert ? 'Update' : 'Create'}</Button>
      </div>
    </form>
  );
}
