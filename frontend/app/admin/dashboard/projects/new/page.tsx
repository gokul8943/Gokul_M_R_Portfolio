'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';
import type { Technology } from '@/lib/api';

interface FormData {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  githubUrl: string;
  liveDemoUrl: string;
  category: string;
  featured: boolean;
  published: boolean;
  displayOrder: number;
  technologyIds: string[];
}

export default function NewProjectPage() {
  const router = useRouter();

  const [form, setForm] = useState<FormData>({
    title: '',
    slug: '',
    shortDescription: '',
    fullDescription: '',
    thumbnail: '',
    githubUrl: '',
    liveDemoUrl: '',
    category: '',
    featured: false,
    published: false,
    displayOrder: 0,
    technologyIds: [],
  });

  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [techLoading, setTechLoading] = useState(true);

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
    } finally {
      setTechLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await apiClient.post('/api/v1/admin/projects', {
        ...form,
        liveDemoUrl: form.liveDemoUrl || undefined,
        githubUrl: form.githubUrl || undefined,
        thumbnail: form.thumbnail || undefined,
      });
      router.push('/admin/dashboard/projects');
    } catch (err: any) {
      setError(err.message || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  if (techLoading) {
    return (
      <div className="py-8">
        <div className="text-zinc-400 font-mono animate-pulse">Loading technologies...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">New Project</h1>
        <p className="text-zinc-400">Add a new project to your portfolio</p>
      </div>

      {error && (
        <div className="p-3 rounded bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Title</label>
            <input
              type="text"
              required
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Slug</label>
            <input
              type="text"
              required
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              placeholder="my-project-slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Short Description</label>
          <textarea
            required
            rows={3}
            className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Full Description</label>
          <textarea
            rows={5}
            className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Thumbnail URL</label>
            <input
              type="text"
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              placeholder="https://res.cloudinary.com/..."
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Category</label>
            <input
              type="text"
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              placeholder="e.g. AI & Integration"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">GitHub URL</label>
            <input
              type="text"
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              placeholder="https://github.com/user/repo"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-1">Live Demo URL</label>
            <input
              type="text"
              className="w-full bg-[#111111] border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/40"
              placeholder="https://demo.example.com"
              value={form.liveDemoUrl}
              onChange={(e) => setForm({ ...form, liveDemoUrl: e.target.value })}
            />
          </div>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="rounded border-zinc-600 text-emerald-600 focus:ring-emerald-500"
            />
            <label className="text-sm text-zinc-300">Featured Project</label>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="rounded border-zinc-600 text-emerald-600 focus:ring-emerald-500"
            />
            <label className="text-sm text-zinc-300">Published</label>
          </div>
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

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors"
        >
          {loading ? 'Creating...' : 'Create Project'}
        </button>
      </form>

      <div className="mt-4">
        <button
          onClick={() => router.push('/admin/dashboard/projects')}
          className="text-sm text-zinc-400 hover:text-white"
        >
          ← Back to projects
        </button>
      </div>
    </div>
  );
}
