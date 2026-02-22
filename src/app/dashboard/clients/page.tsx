'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Client } from '@/lib/types';
import { CrudPage } from '@/components/dashboard/CrudPage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Users } from 'lucide-react';

export default function DashboardClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    const res = await api.clients.list();
    if (res.success) {
      setClients(Array.isArray(res.content) ? res.content as Client[] : []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return (
    <CrudPage<Client>
      title="Clients"
      description="Manage your client list"
      items={clients}
      isLoading={isLoading}
      getItemId={(c) => c.id}
      getItemTitle={(c) => c.name}
      emptyIcon={<Users size={48} />}
      emptyMessage="No clients yet"
      onDelete={async (client) => { await api.clients.delete(client.id); await fetch(); }}
      renderItem={(client) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center overflow-hidden">
            {client.logoImage ? <img src={client.logoImage} alt="" className="w-full h-full object-cover" /> : <Users size={16} className="text-surface-400" />}
          </div>
          <h3 className="font-semibold text-surface-900 dark:text-white">{client.name}</h3>
        </div>
      )}
      renderForm={(client, onClose, onSave) => (
        <ClientForm client={client} onClose={onClose} onSave={() => { onSave(); fetch(); }} />
      )}
    />
  );
}

function ClientForm({ client, onClose, onSave }: { client: Client | null; onClose: () => void; onSave: () => void }) {
  const [form, setForm] = useState({ name: client?.name || '', logoImage: client?.logoImage || '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const res = client ? await api.clients.update(client.id, form) : await api.clients.create(form);
    if (res.success) { onSave(); } else { setError(!res.success ? res.content.message || 'Failed' : 'Failed'); }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">{error}</div>}
      <Input id="name" label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <Input id="logo" label="Logo Image URL" type="url" value={form.logoImage} onChange={(e) => setForm({ ...form, logoImage: e.target.value })} />
      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button variant="primary" type="submit" isLoading={isSubmitting}>{client ? 'Update' : 'Create'}</Button>
      </div>
    </form>
  );
}
