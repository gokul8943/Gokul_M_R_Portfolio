'use client';

export const dynamic = 'force-dynamic';

import { apiClient } from '@/lib/api';
import type { Project } from '@/lib/api';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await apiClient.get<{ data: Project[]; meta: any }>(
        '/api/v1/projects?admin=true',
      );
      setProjects(data.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await apiClient.delete(`/api/v1/admin/projects/${id}`);
      setProjects(projects.filter((p) => p.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete project');
    }
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="text-zinc-400 font-mono animate-pulse">Loading projects...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-zinc-400">Manage your portfolio projects</p>
        </div>
        <Link
          href="/admin/dashboard/projects/new"
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-lg font-medium transition-colors"
        >
          + Add Project
        </Link>
      </div>

      {error && (
        <div className="p-3 rounded bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 bg-[#111111]">
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase">Title</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase">Category</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-center">Status</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-center">Featured</th>
              <th className="px-6 py-3 text-xs font-bold text-zinc-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">
                  No projects found. Create your first project.
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr key={project.id} className="hover:bg-zinc-900/30 transition-colors">
                  <td className="px-6 py-4">
                    <Link
                      href={`/admin/dashboard/projects/${project.id}/edit`}
                      className="text-sm font-medium text-white hover:text-emerald-400"
                    >
                      {project.title}
                    </Link>
                    <p className="text-xs text-zinc-500 mt-1">{project.slug}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded bg-zinc-900/50 border border-zinc-800 text-zinc-400">
                      {project.category || '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      project.published
                        ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800'
                    }`}>
                      {project.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {project.featured ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-950/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                        ★
                      </span>
                    ) : (
                      <span className="text-[10px] text-zinc-600">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/dashboard/projects/${project.id}/edit`}
                      className="text-sm text-zinc-400 hover:text-emerald-400 mr-3"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(project.id)}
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
