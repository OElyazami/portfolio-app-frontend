'use client';

import React, { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import type { Project } from '@/lib/types';
import { CrudPage } from '@/components/dashboard/CrudPage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { getStatusColor, getStatusLabel } from '@/lib/utils';
import { Layers, Star } from 'lucide-react';

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    const res = await api.projects.myProjects();
    if (res.success) {
      setProjects(Array.isArray(res.content) ? res.content as Project[] : []);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async (project: Project) => {
    await api.projects.delete(project.id);
    await fetchProjects();
  };

  return (
    <CrudPage<Project>
      title="Projects"
      description="Manage your portfolio projects"
      items={projects}
      isLoading={isLoading}
      getItemId={(p) => p.id}
      getItemTitle={(p) => p.title}
      emptyIcon={<Layers size={48} />}
      emptyMessage="No projects yet"
      onDelete={handleDelete}
      renderItem={(project) => (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-surface-900 dark:text-white">
              {project.title}
            </h3>
            {project.isFeatured && (
              <Star size={14} className="text-amber-500 fill-current" />
            )}
            {project.status && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(project.status)}`}>
                {getStatusLabel(project.status)}
              </span>
            )}
          </div>
          <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-1">
            {project.shortDescription || project.description || 'No description'}
          </p>
          {project.skills && project.skills.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {project.skills.slice(0, 4).map((s) => (
                <Badge key={s.id} variant="default">{s.name}</Badge>
              ))}
            </div>
          )}
        </div>
      )}
      renderForm={(project, onClose, onSave) => (
        <ProjectForm
          project={project}
          onClose={onClose}
          onSave={() => {
            onSave();
            fetchProjects();
          }}
        />
      )}
    />
  );
}

function ProjectForm({
  project,
  onClose,
  onSave,
}: {
  project: Project | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [form, setForm] = useState({
    title: project?.title || '',
    description: project?.description || '',
    shortDescription: project?.shortDescription || '',
    coverImage: project?.coverImage || '',
    projectUrl: project?.projectUrl || '',
    repositoryUrl: project?.repositoryUrl || '',
    startDate: project?.startDate || '',
    endDate: project?.endDate || '',
    status: project?.status || 'in_progress',
    isFeatured: project?.isFeatured || false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const payload = {
      ...form,
      startDate: form.startDate || null,
      endDate: form.endDate || null,
    };

    const res = project
      ? await api.projects.update(project.id, payload)
      : await api.projects.create(payload);

    if (res.success) {
      onSave();
    } else {
      setError(!res.success ? res.content.message || 'Failed to save' : 'Failed to save');
    }
    setIsSubmitting(false);
  };

  const update = (field: string, value: unknown) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <Input
        id="title"
        label="Title"
        value={form.title}
        onChange={(e) => update('title', e.target.value)}
        required
      />

      <Input
        id="shortDescription"
        label="Short Description"
        value={form.shortDescription}
        onChange={(e) => update('shortDescription', e.target.value)}
      />

      <Textarea
        id="description"
        label="Description"
        value={form.description}
        onChange={(e) => update('description', e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          id="projectUrl"
          label="Project URL"
          type="url"
          value={form.projectUrl}
          onChange={(e) => update('projectUrl', e.target.value)}
        />
        <Input
          id="repositoryUrl"
          label="Repository URL"
          type="url"
          value={form.repositoryUrl}
          onChange={(e) => update('repositoryUrl', e.target.value)}
        />
      </div>

      <Input
        id="coverImage"
        label="Cover Image URL"
        type="url"
        value={form.coverImage}
        onChange={(e) => update('coverImage', e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          id="startDate"
          label="Start Date"
          type="date"
          value={form.startDate}
          onChange={(e) => update('startDate', e.target.value)}
        />
        <Input
          id="endDate"
          label="End Date"
          type="date"
          value={form.endDate}
          onChange={(e) => update('endDate', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">
            Status
          </label>
          <select
            value={form.status}
            onChange={(e) => update('status', e.target.value)}
            className="w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm dark:border-surface-600 dark:bg-surface-800 dark:text-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="planned">Planned</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="on_hold">On Hold</option>
          </select>
        </div>

        <div className="flex items-end pb-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => update('isFeatured', e.target.checked)}
              className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
            />
            <span className="text-sm font-medium text-surface-700 dark:text-surface-300">
              Featured Project
            </span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="secondary" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" isLoading={isSubmitting}>
          {project ? 'Update' : 'Create'} Project
        </Button>
      </div>
    </form>
  );
}
