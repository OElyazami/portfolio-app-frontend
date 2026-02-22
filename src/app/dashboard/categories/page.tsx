'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Category } from '@/lib/types';
import { CrudPage } from '@/components/dashboard/CrudPage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Tag } from 'lucide-react';

export default function DashboardCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    const res = await api.categories.list();
    if (res.success) {
      setCategories(Array.isArray(res.content) ? res.content as Category[] : []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return (
    <CrudPage<Category>
      title="Categories"
      description="Manage project categories"
      items={categories}
      isLoading={isLoading}
      getItemId={(c) => c.id}
      getItemTitle={(c) => c.name}
      emptyIcon={<Tag size={48} />}
      emptyMessage="No categories yet"
      onDelete={async (cat) => { await api.categories.delete(cat.id); await fetch(); }}
      renderItem={(cat) => (
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: cat.color || '#6366f1' }}
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-surface-900 dark:text-white">{cat.name}</h3>
              <Badge variant={cat.isActive ? 'success' : 'default'}>
                {cat.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            {cat.description && (
              <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-1">{cat.description}</p>
            )}
          </div>
        </div>
      )}
      renderForm={(cat, onClose, onSave) => (
        <CategoryForm category={cat} onClose={onClose} onSave={() => { onSave(); fetch(); }} />
      )}
    />
  );
}

function CategoryForm({ category, onClose, onSave }: { category: Category | null; onClose: () => void; onSave: () => void }) {
  const [form, setForm] = useState({
    name: category?.name || '',
    description: category?.description || '',
    color: category?.color || '#6366f1',
    icon: category?.icon || '',
    isActive: category?.isActive ?? true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const res = category ? await api.categories.update(category.id, form) : await api.categories.create(form);
    if (res.success) { onSave(); } else { setError(!res.success ? res.content.message || 'Failed' : 'Failed'); }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">{error}</div>}
      <Input id="name" label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <Textarea id="description" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">Color</label>
          <input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="w-full h-10 rounded-xl border border-surface-300 bg-white p-1 cursor-pointer dark:border-surface-600 dark:bg-surface-800" />
        </div>
        <Input id="icon" label="Icon" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="e.g. 🌐" />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" />
        <span className="text-sm font-medium text-surface-700 dark:text-surface-300">Active</span>
      </label>
      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button variant="primary" type="submit" isLoading={isSubmitting}>{category ? 'Update' : 'Create'}</Button>
      </div>
    </form>
  );
}
