'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import type { Technology } from '@/lib/api';

interface FormData {
  name: string;
  category: string;
  icon: string;
  experienceLevel: string;
  displayOrder: number;
  isVisible: boolean;
}

const CATEGORIES = [
  'Frontend',
  'Backend',
  'Database',
  'DevOps',
  'Tools',
  'AI & Integration',
];

export default function TechStackPage() {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [form, setForm] = useState<FormData>({
    name: '',
    category: 'Frontend',
    icon: '',
    experienceLevel: '',
    displayOrder: 0,
    isVisible: true,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTechnologies();
  }, []);

  const fetchTechnologies = async () => {
    try {
      const data = await apiClient.get<{ data: Technology[]; meta: any }>(
        '/api/v1/technologies?admin=true&limit=100',
      );
      setTechnologies(data.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load technologies');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (editingId) {
        await apiClient.patch(`/api/v1/admin/technologies/${editingId}`, form);
        setEditingId(null);
      } else {
        await apiClient.post('/api/v1/admin/technologies', form);
      }
      setForm({
        name: '',
        category: 'Frontend',
        icon: '',
        experienceLevel: '',
        displayOrder: 0,
        isVisible: true,
      });
      await fetchTechnologies();
    } catch (err: any) {
      setError(err.message || 'Failed to save technology');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (tech: Technology) => {
    setForm({
      name: tech.name,
      category: tech.category,
      icon: tech.icon || '',
      experienceLevel: tech.experienceLevel || '',
      displayOrder: tech.displayOrder,
      isVisible: tech.isVisible,
    });
    setEditingId(tech.id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this technology?')) return;
    try {
      await apiClient.delete(`/api/v1/admin/technologies/${id}`);
      await fetchTechnologies();
    } catch (err: any) {
      setError(err.message || 'Failed to delete technology');
    }
  };

  const handleToggleVisibility = async (id: string, current: boolean) => {
    try {
      await apiClient.patch(`/api/v1/admin/technologies/${id}`, {
        isVisible: !current,
      });
      await fetchTechnologies();
    } catch (err: any) {
      setError(err.message || 'Failed to update visibility');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Tech Stack</h1>
          <p className="text-zinc-400">Manage technologies displayed on your portfolio</p>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Add/Edit Form */}
      <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">
          {editingId ? 'Edit Technology' : 'Add Technology'}
        </h2>
        {editingId && (
          <button
            onClick={() => setEditingId(null)}
            className="text-xs text-zinc-500 hover:text-white mb-4"
          >
            Cancel
          </button>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Name</label>
            <input
              type="text"
              required
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Category</label>
            <select
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-1">
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Icon</label>
            <input
              type="text"
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              placeholder="FaReact"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-2.5 px-6 rounded-lg transition-colors"
          >
            {loading ? 'Saving...' : editingId ? 'Update' : 'Add'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 bg-[#111111]">
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase">Name</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase">Category</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-center">Visible</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-center">Order</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {technologies.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">
                  No technologies yet.
                </td>
              </tr>
            ) : (
              [...technologies]
                .sort((a, b) => a.displayOrder - b.displayOrder)
                .map((tech) => (
                  <tr key={tech.id} className="hover:bg-zinc-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-white">{tech.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2 py-1 rounded bg-zinc-900/50 border border-zinc-800 text-zinc-400">
                        {tech.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleVisibility(tech.id, tech.isVisible)}
                        className={`px-2 py-1 rounded text-[10px] font-bold ${
                          tech.isVisible
                            ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800'
                        }`}
                      >
                        {tech.isVisible ? '👁️' : '🙈'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-xs text-zinc-400">{tech.displayOrder}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleEdit(tech)}
                        className="text-sm text-zinc-400 hover:text-emerald-400 mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(tech.id)}
                        className="text-sm text-red-400 hover:text-red-300"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
