import type { ReactNode } from 'react';
import type { NodeProfile, UserAccount } from '@/data/mockData';

export interface DashboardLayoutProps {
  node: NodeProfile;
  user: UserAccount;
  sidebar: ReactNode;
  content: ReactNode;
}

export function DashboardLayout({ node, user, sidebar, content }: DashboardLayoutProps) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-10 text-stone-100 md:flex-row">
      <aside className="glass-panel flex flex-1 flex-col gap-6 rounded-3xl p-6 md:max-w-xs">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Nodo</p>
          <h2 className="text-2xl font-semibold text-white">{node.name}</h2>
          <p className="text-sm text-stone-200/80">{node.location}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-200/70">Miembro activo</p>
          <p className="mt-2 text-lg font-semibold text-white">{user.name}</p>
          <p className="text-xs text-stone-200/80">{user.email}</p>
          {user.lastLogin ? (
            <p className="mt-2 text-xs text-stone-300/70">
              Último acceso: {new Date(user.lastLogin).toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short' })}
            </p>
          ) : null}
        </div>
        <div className="space-y-2 text-sm text-stone-200">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Anfitrión</p>
          <p className="text-base font-medium text-white">{node.host.name}</p>
          <p className="text-xs text-stone-200/80">{node.host.email}</p>
          <p className="text-xs text-stone-200/80">{node.host.phone}</p>
        </div>
        {sidebar}
      </aside>
      <main className="flex flex-[2] flex-col gap-8">{content}</main>
    </div>
  );
}
