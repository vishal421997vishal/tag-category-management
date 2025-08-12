import React, { useState, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TagCategoryCard from './components/TagCategoryCard/TagCategoryCard';
import TagCategoryForm from './components/TagCategoryForm/TagCategoryForm';
import sampleDataRaw from './data/sampleData.json';
import type { ITagCategory } from './interfaces/interfaces';

function toArray(data: any): ITagCategory[] {
  if (Array.isArray(data)) return data;
  return [data];
}

const initialCategories = toArray(sampleDataRaw as any) as ITagCategory[];

export default function App() {
  const [categories, setCategories] = useState<ITagCategory[]>(initialCategories);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<ITagCategory | null>(null);

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };
  const openEdit = (c: ITagCategory) => {
    setEditing(c);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const confirm = window.confirm('Delete this category? This will remove it from the list.');
    if (!confirm) return;
    // soft delete vs hard delete: here we remove from list (hard delete). To soft-delete, set deleted=true instead.
    setCategories(prev => prev.filter(p => p.id !== id));
  };

  const handleSubmit = (payload: Partial<ITagCategory>) => {
    if (editing) {
      // update
      setCategories(prev =>
          prev.map(c => (c.id === editing.id ? { ...c, ...payload, lastUpdatedAt: Date.now() } as ITagCategory : c))
      );
    } else {
      // create
      const newItem: ITagCategory = {
        ...(payload as ITagCategory),
        id: payload.id ?? uuidv4(),
        createdAt: Date.now(),
        lastUpdatedAt: Date.now(),
        deleted: false,
      } as ITagCategory;
      setCategories(prev => [newItem, ...prev]);
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditing(null);
  };

  const activeCount = useMemo(() => categories.filter(c => !c.deleted).length, [categories]);

  return (
      <div className="app-container">
        <div className="header">
          <div>
            <h1>Tag Category Management</h1>
            <div style={{ color: 'var(--muted)', marginTop: 6 }}>{activeCount} categories</div>
          </div>
          <div>
            <button className="btn small" onClick={openCreate}>+ Create Category</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
          {categories.map(cat => (
              <TagCategoryCard key={cat.id} category={cat} onEdit={() => openEdit(cat)} onDelete={() => handleDelete(cat.id)} />
          ))}
        </div>

        {showForm && (
            <div style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
            }}>
              <div style={{ width: 'min(1000px,95%)', maxHeight: '90vh', overflowY: 'auto' }}>
                <TagCategoryForm initialData={editing ?? undefined} onSubmit={handleSubmit} onCancel={handleCancel} />
              </div>
            </div>
        )}
      </div>
  );
}
