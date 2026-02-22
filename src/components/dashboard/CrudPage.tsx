'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Plus, Pencil, Trash2, AlertTriangle, Search } from 'lucide-react';

interface CrudPageProps<T> {
  title: string;
  description: string;
  items: T[];
  isLoading: boolean;
  renderItem: (item: T) => React.ReactNode;
  renderForm: (
    item: T | null,
    onClose: () => void,
    onSave: () => void
  ) => React.ReactNode;
  onDelete: (item: T) => Promise<void>;
  getItemId: (item: T) => number;
  getItemTitle: (item: T) => string;
  emptyIcon: React.ReactNode;
  emptyMessage: string;
}

export function CrudPage<T>({
  title,
  description,
  items,
  isLoading,
  renderItem,
  renderForm,
  onDelete,
  getItemId,
  getItemTitle,
  emptyIcon,
  emptyMessage,
}: CrudPageProps<T>) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [deletingItem, setDeletingItem] = useState<T | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleEdit = (item: T) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    setIsDeleting(true);
    await onDelete(deletingItem);
    setDeletingItem(null);
    setIsDeleting(false);
  };

  const filteredItems = searchQuery
    ? items.filter((item) =>
        getItemTitle(item).toLowerCase().includes(searchQuery.toLowerCase())
      )
    : items;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-surface-900 dark:text-white tracking-tight">
            {title}
          </h1>
          <p className="text-surface-400 dark:text-surface-500 text-sm mt-0.5">
            {description}
          </p>
        </div>
        <Button variant="primary" onClick={handleCreate} className="shrink-0">
          <Plus size={15} />
          Add New
        </Button>
      </div>

      {/* Search */}
      {!isLoading && items.length > 3 && (
        <div className="relative mb-5">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder={`Search ${title.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50/50 dark:bg-surface-800/50 text-sm text-surface-900 dark:text-white placeholder-surface-400 dark:placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15 focus:border-brand-500 dark:focus:border-brand-400 transition-all"
          />
        </div>
      )}

      {/* Items */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-surface-200/80 dark:border-surface-700/40 bg-white dark:bg-surface-800/60 p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-48 mb-2" />
                  <Skeleton className="h-3.5 w-32" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <div
              key={getItemId(item)}
              className="group rounded-xl border border-surface-200/80 dark:border-surface-700/40 bg-white dark:bg-surface-800/60 p-4 transition-all duration-200 hover:border-surface-300 dark:hover:border-surface-600 hover:shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex-1 min-w-0">{renderItem(item)}</div>
                <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-2 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:text-brand-400 dark:hover:bg-brand-900/20 transition-colors"
                    title="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setDeletingItem(item)}
                    className="p-2 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : searchQuery ? (
        <EmptyState
          icon={<Search size={28} />}
          title="No results found"
          description={`No ${title.toLowerCase()} match "${searchQuery}"`}
        />
      ) : (
        <EmptyState
          icon={emptyIcon}
          title={emptyMessage}
          description="Click the button above to add one"
          action={
            <Button variant="primary" onClick={handleCreate}>
              <Plus size={15} />
              Add New
            </Button>
          }
        />
      )}

      {/* Item Count */}
      {!isLoading && items.length > 0 && (
        <div className="mt-4 text-center">
          <span className="text-xs text-surface-400 dark:text-surface-500">
            {searchQuery
              ? `${filteredItems.length} of ${items.length} ${title.toLowerCase()}`
              : `${items.length} ${title.toLowerCase()} total`}
          </span>
        </div>
      )}

      {/* Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingItem ? `Edit ${title.slice(0, -1)}` : `New ${title.slice(0, -1)}`}
        size="lg"
      >
        {renderForm(editingItem, () => setIsFormOpen(false), () => {
          setIsFormOpen(false);
        })}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingItem}
        onClose={() => setDeletingItem(null)}
        title="Confirm Delete"
        size="sm"
      >
        <div className="text-center py-2">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-900/15 ring-1 ring-red-100 dark:ring-red-900/30 flex items-center justify-center mb-5">
            <AlertTriangle size={24} className="text-red-500 dark:text-red-400" />
          </div>
          <p className="text-surface-500 dark:text-surface-400 text-sm mb-1">
            Are you sure you want to delete
          </p>
          <p className="font-bold text-surface-900 dark:text-white mb-6 text-[15px]">
            &quot;{deletingItem ? getItemTitle(deletingItem) : ''}&quot;?
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              variant="secondary"
              onClick={() => setDeletingItem(null)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              isLoading={isDeleting}
              onClick={handleDelete}
            >
              <Trash2 size={14} />
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
