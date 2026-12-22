'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import type { Experience, Technology } from '@/lib/api';

interface FormData {
  company: string;
  role: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string;
  achievements: string;
  technologyIds: string[];
  displayOrder: number;
  isVisible: boolean;
}

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [form, setForm] = useState<FormData>({
    company: '',
    role: '',
    employmentType: 'Full-time',
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    description: '',
    responsibilities: '',
    achievements: '',
    technologyIds: [],
    displayOrder: 0,
    isVisible: true,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingInitial, setLoadingInitial] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [expRes, techRes] = await Promise.all([
        apiClient.get<{ data: Experience[]; meta: any }>('/api/v1/experience?admin=true&limit=100'),
        apiClient.get<{ data: Technology[]; meta: any }>('/api/v1/technologies?admin=true&limit=100'),
      ]);
      setExperiences(expRes.data);
      setTechnologies(techRes.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoadingInitial(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const responsibilities = form.responsibilities
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);
    const achievements = form.achievements
      .split('\n')
      .map((a) => a.trim())
      .filter(Boolean);

    const payload = {
      ...form,
      responsibilities,
      achievements,
      startDate: new Date(form.startDate).toISOString(),
      endDate: form.isCurrent || !form.endDate ? null : new Date(form.endDate).toISOString(),
      isCurrent: form.isCurrent,
    };

    try {
      if (editingId) {
        await apiClient.patch(`/api/v1/admin/experience/${editingId}`, payload);
        setEditingId(null);
      } else {
        await apiClient.post('/api/v1/admin/experience', payload);
      }
      setForm({
        company: '',
        role: '',
        employmentType: 'Full-time',
        location: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        description: '',
        responsibilities: '',
        achievements: '',
        technologyIds: [],
        displayOrder: 0,
        isVisible: true,
      });
      await fetchData();
    } catch (err: any) {
      setError(err.message || 'Failed to save experience');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (exp: Experience) => {
    setForm({
      company: exp.company,
      role: exp.role,
      employmentType: exp.employmentType || 'Full-time',
      location: exp.location || '',
      startDate: exp.startDate.slice(0, 10),
      endDate: exp.endDate ? exp.endDate.slice(0, 10) : '',
      isCurrent: exp.isCurrent,
      description: exp.description || '',
      responsibilities: (exp.responsibilities || []).join('\n'),
      achievements: (exp.achievements || []).join('\n'),
      technologyIds: exp.technologies?.map((t: any) => t.technology.id) || [],
      displayOrder: exp.displayOrder,
      isVisible: exp.isVisible,
    });
    setEditingId(exp.id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this experience entry?')) return;
    try {
      await apiClient.delete(`/api/v1/admin/experience/${id}`);
      await fetchData();
    } catch (err: any) {
      setError(err.message || 'Failed to delete experience');
    }
  };

  const handleToggleVisibility = async (id: string, current: boolean) => {
    try {
      await apiClient.patch(`/api/v1/admin/experience/${id}`, {
        isVisible: !current,
      });
      await fetchData();
    } catch (err: any) {
      setError(err.message || 'Failed to update visibility');
    }
  };

  if (loadingInitial) {
    return (
      <div className="py-8">
        <div className="text-zinc-400 font-mono animate-pulse">Loading experience...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Work Experience</h1>
          <p className="text-zinc-400">Manage your professional experience</p>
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
          {editingId ? 'Edit Experience' : 'Add Experience'}
        </h2>
        {editingId && (
          <button
            onClick={() => setEditingId(null)}
            className="text-xs text-zinc-500 hover:text-white mb-4"
          >
            Cancel
          </button>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Company</label>
              <input
                type="text"
                required
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Role</label>
              <input
                type="text"
                required
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Employment Type</label>
              <select
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                value={form.employmentType}
                onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
              >
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Location</label>
              <input
                type="text"
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                placeholder="Remote / City"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Start Date</label>
              <input
                type="date"
                required
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">End Date</label>
              <input
                type="date"
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                disabled={form.isCurrent}
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <input
              type="checkbox"
              checked={form.isCurrent}
              onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })}
              className="rounded border-zinc-600 text-emerald-600 focus:ring-emerald-500"
            />
            <label className="text-sm text-zinc-300">Current Position</label>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Description</label>
            <textarea
              rows={3}
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Responsibilities (one per line)</label>
            <textarea
              rows={3}
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40 font-mono text-xs"
              value={form.responsibilities}
              onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Achievements (one per line)</label>
            <textarea
              rows={3}
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40 font-mono text-xs"
              value={form.achievements}
              onChange={(e) => setForm({ ...form, achievements: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Technologies</label>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <label key={tech.id} className="cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.technologyIds.includes(tech.id)}
                    onChange={(e) => {
                      const ids = e.target.checked
                        ? [...form.technologyIds, tech.id]
                        : form.technologyIds.filter((id) => id !== tech.id);
                      setForm({ ...form, technologyIds: ids });
                    }}
                    className="rounded border-zinc-600 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="ml-2 text-xs text-zinc-300 hover:text-emerald-400">{tech.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.isVisible}
                onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                className="rounded border-zinc-600 text-emerald-600 focus:ring-emerald-500"
              />
              <label className="text-sm text-zinc-300">Visible on Portfolio</label>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Display Order</label>
              <input
                type="number"
                className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
                value={form.displayOrder}
                onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors w-full"
          >
            {loading ? 'Saving...' : editingId ? 'Update Experience' : 'Add Experience'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 bg-[#111111]">
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase">Role @ Company</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-center">Period</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-center">Status</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {experiences.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-zinc-500">
                  No experience records yet.
                </td>
              </tr>
            ) : (
              [...experiences]
                .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
                .map((exp) => (
                  <tr key={exp.id} className="hover:bg-zinc-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-white">{exp.role}</span>
                      <span className="text-zinc-500 text-xs"> @ {exp.company}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-xs text-zinc-400">
                        {new Date(exp.startDate).getFullYear()} -{' '}
                        {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleVisibility(exp.id, exp.isVisible)}
                        className={`px-2 py-1 rounded text-[10px] font-bold ${
                          exp.isVisible
                            ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800'
                        }`}
                      >
                        {exp.isVisible ? '👁️' : '🙈'}
                      </button>
                      {exp.isCurrent && (
                        <span className="ml-2 px-2 py-0.5 rounded bg-emerald-950/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                          Current
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleEdit(exp)}
                        className="text-sm text-zinc-400 hover:text-emerald-400 mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(exp.id)}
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
