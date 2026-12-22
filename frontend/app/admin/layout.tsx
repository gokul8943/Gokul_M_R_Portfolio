'use client';

import { useAuth } from '@/lib/auth-context';
import { useEffect } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, logout, checkAuth } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#030014] flex items-center justify-center">
        <div className="text-emerald-400 font-mono animate-pulse">
          Loading admin panel...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // middleware should redirect, but just in case
  }

  return (
    <div className="min-h-screen bg-[#030014] text-zinc-300">
      <AdminSidebar onLogout={logout} />
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}

function AdminSidebar({ onLogout }: { onLogout: () => void }) {
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-[#0c0c0c] border-r border-zinc-800 flex flex-col">
      <div className="p-6 border-b border-zinc-800">
        <span className="text-xl font-bold font-mono text-gradient">Gokul M R</span>
        <p className="text-xs text-zinc-500 mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <AdminNavItem href="/admin/dashboard" label="Dashboard" icon="◆" />
        <AdminNavItem href="/admin/dashboard/projects" label="Projects" icon="▣" />
        <AdminNavItem href="/admin/dashboard/tech-stack" label="Tech Stack" icon="▤" />
        <AdminNavItem href="/admin/dashboard/experience" label="Experience" icon="▥" />
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <button
          onClick={onLogout}
          className="w-full py-2.5 bg-transparent hover:bg-zinc-800 text-zinc-400 hover:text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
        >
          <span className="text-xs">⌧</span>
          Sign Out
        </button>
      </div>
    </aside>
  );
}

function AdminNavItem({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
    >
      <span className="text-emerald-400 w-5 text-center">{icon}</span>
      {label}
    </a>
  );
}
