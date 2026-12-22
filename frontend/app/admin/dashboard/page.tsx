'use client';

export const dynamic = 'force-dynamic';

import { apiClient } from '@/lib/api';
import type { Project, Technology, Experience } from '@/lib/api';

interface StatCardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center text-emerald-900`}>
          <span className="text-lg">{icon}</span>
        </div>
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  // Fetch counts from backend
  const [projects, technologies, experience] = await Promise.all([
    apiClient.get<{ data: Project[]; meta: any }>('/api/v1/projects?admin=true').catch(() => ({ data: [], meta: { total: 0 } })),
    apiClient.get<{ data: Technology[]; meta: any }>('/api/v1/technologies?admin=true').catch(() => ({ data: [], meta: { total: 0 } })),
    apiClient.get<{ data: Experience[]; meta: any }>('/api/v1/experience?admin=true').catch(() => ({ data: [], meta: { total: 0 } })),
  ]);

  const projectCount = projects.meta?.total || projects.data.length;
  const techCount = technologies.data.filter((t: Technology) => t.isVisible).length;
  const experienceCount = experience.data.filter((e: Experience) => e.isVisible).length;
  const publishedCount = projects.data.filter((p: Project) => p.published).length;
  const featuredCount = projects.data.filter((p: Project) => p.featured).length;

  const recentProjects = [...projects.data]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-zinc-400">Manage your portfolio content</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Projects" value={projectCount} icon="▣" color="bg-zinc-800 border border-zinc-600" />
        <StatCard title="Published" value={publishedCount} icon="●" color="bg-emerald-500/20 border border-emerald-500/30" />
        <StatCard title="Technologies" value={techCount} icon="▤" color="bg-blue-500/20 border border-blue-500/30" />
        <StatCard title="Experience" value={experienceCount} icon="▥" color="bg-purple-500/20 border border-purple-500/30" />
      </div>

      {/* Quick Actions */}
      <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/admin/dashboard/projects/new"
            className="flex flex-col items-center justify-center p-4 bg-[#111111] border border-zinc-800 rounded-lg hover:border-emerald-500/30 hover:bg-zinc-900/40 transition-colors"
          >
            <span className="text-2xl mb-2">▣</span>
            <span className="text-sm font-medium text-white">Add Project</span>
          </a>
          <a
            href="/admin/dashboard/tech-stack"
            className="flex flex-col items-center justify-center p-4 bg-[#111111] border border-zinc-800 rounded-lg hover:border-emerald-500/30 hover:bg-zinc-900/40 transition-colors"
          >
            <span className="text-2xl mb-2">▤</span>
            <span className="text-sm font-medium text-white">Manage Tech Stack</span>
          </a>
          <a
            href="/admin/dashboard/experience"
            className="flex flex-col items-center justify-center p-4 bg-[#111111] border border-zinc-800 rounded-lg hover:border-emerald-500/30 hover:bg-zinc-900/40 transition-colors"
          >
            <span className="text-2xl mb-2">▥</span>
            <span className="text-sm font-medium text-white">Manage Experience</span>
          </a>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">Recent Projects</h2>
        {recentProjects.length === 0 ? (
          <p className="text-zinc-500 text-sm">No projects yet.</p>
        ) : (
          <div className="space-y-3">
            {recentProjects.map((p: Project) => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded bg-[#111111]/50">
                <div>
                  <p className="text-sm font-medium text-white">{p.title}</p>
                  <p className="text-xs text-zinc-500">{p.category || 'Uncategorized'}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    p.published ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/30' : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800'
                  }`}>
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    p.featured ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-500/30' : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800'
                  }`}>
                    {p.featured ? 'Featured' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
