'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Skill } from '@/lib/types';
import { CrudPage } from '@/components/dashboard/CrudPage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Zap, Star } from 'lucide-react';

export default function DashboardSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSkills = useCallback(async () => {
    setIsLoading(true);
    const res = await api.skills.list();
    if (res.success) {
      setSkills(Array.isArray(res.content) ? res.content as Skill[] : []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  return (
    <CrudPage<Skill>
      title="Skills"
      description="Manage your skills and technologies"
      items={skills}
      isLoading={isLoading}
      getItemId={(s) => s.id}
      getItemTitle={(s) => s.name}
      emptyIcon={<Zap size={48} />}
      emptyMessage="No skills yet"
      onDelete={async (skill) => {
        await api.skills.delete(skill.id);
        await fetchSkills();
      }}
      renderItem={(skill) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center text-brand-600 dark:text-brand-400">
            {skill.icon ? <span>{skill.icon}</span> : <Zap size={16} />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-surface-900 dark:text-white">
                {skill.name}
              </span>
              {skill.isFeatured && (
                <Star size={12} className="text-amber-500 fill-current" />
              )}
            </div>
            {skill.yearsOfExperience && (
              <span className="text-xs text-surface-400">
                {skill.yearsOfExperience} years exp.
              </span>
            )}
          </div>
        </div>
      )}
      renderForm={(skill, onClose, onSave) => (
        <SkillForm skill={skill} onClose={onClose} onSave={() => { onSave(); fetchSkills(); }} />
      )}
    />
  );
}

function SkillForm({
  skill,
  onClose,
  onSave,
}: {
  skill: Skill | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [form, setForm] = useState({
    name: skill?.name || '',
    icon: skill?.icon || '',
    yearsOfExperience: skill?.yearsOfExperience ?? '',
    isFeatured: skill?.isFeatured || false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const payload = {
      name: form.name,
      icon: form.icon || null,
      yearsOfExperience: form.yearsOfExperience ? Number(form.yearsOfExperience) : null,
      isFeatured: form.isFeatured,
    };

    const res = skill
      ? await api.skills.update(skill.id, payload)
      : await api.skills.create(payload);

    if (res.success) {
      onSave();
    } else {
      setError(!res.success ? res.content.message || 'Failed to save' : 'Failed');
    }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}
      <Input
        id="name"
        label="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <Input
        id="icon"
        label="Icon (emoji or text)"
        value={form.icon}
        onChange={(e) => setForm({ ...form, icon: e.target.value })}
        placeholder="e.g. ⚛️ or React"
      />
      <Input
        id="years"
        label="Years of Experience"
        type="number"
        min="0"
        value={String(form.yearsOfExperience)}
        onChange={(e) => setForm({ ...form, yearsOfExperience: e.target.value })}
      />
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={form.isFeatured}
          onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
          className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
        />
        <span className="text-sm font-medium text-surface-700 dark:text-surface-300">
          Featured Skill
        </span>
      </label>
      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button variant="primary" type="submit" isLoading={isSubmitting}>
          {skill ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  );
}
