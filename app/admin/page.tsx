'use client';

import { useMemo, useState } from 'react';
import { regenHausNode, users } from '@/data/mockData';

interface NewUserFormState {
  email: string;
  code: string;
  name: string;
}

const emptyUser: NewUserFormState = {
  email: '',
  code: '',
  name: ''
};

export default function AdminPage() {
  const [form, setForm] = useState<NewUserFormState>(emptyUser);
  const [draftManual, setDraftManual] = useState(regenHausNode.conductManual.map((section) => section.content).join('\n\n'));
  const [logs, setLogs] = useState<string[]>([]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLogs((prev) => [
      `Nuevo usuario creado: ${form.name} (${form.email}) asignado a Regen Haus con código ${form.code}.`,
      ...prev
    ]);
    setForm(emptyUser);
  };

  const usersByNode = useMemo(() => users.filter((user) => user.nodeId === regenHausNode.id), []);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-4 py-16 text-stone-100">
      <header className="glass-panel rounded-3xl p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Backoffice</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Panel de administración</h1>
        <p className="mt-2 text-sm text-stone-200/80">
          Esta vista ilustra cómo los administradores pueden gestionar usuarios, contenidos y manuales. En una integración real se
          conectaría con Supabase, Airtable o un CMS Headless.
        </p>
      </header>
      <section className="glass-panel rounded-3xl p-6">
        <h2 className="text-xl font-semibold text-white">Miembros registrados en Regen Haus</h2>
        <table className="mt-4 w-full table-auto text-left text-sm text-stone-200/80">
          <thead className="text-xs uppercase tracking-[0.3em] text-stone-300">
            <tr>
              <th className="pb-2">Nombre</th>
              <th className="pb-2">Email</th>
              <th className="pb-2">Código</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {usersByNode.map((user) => (
              <tr key={user.id}>
                <td className="py-2 text-stone-100">{user.name}</td>
                <td className="py-2">{user.email}</td>
                <td className="py-2">{user.accessCode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="glass-panel flex flex-col gap-4 rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-white">Crear nuevo acceso</h2>
          <label className="text-sm text-stone-200">
            Nombre completo
            <input
              required
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white focus:border-meadow focus:outline-none focus:ring-2 focus:ring-meadow/30"
            />
          </label>
          <label className="text-sm text-stone-200">
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white focus:border-meadow focus:outline-none focus:ring-2 focus:ring-meadow/30"
            />
          </label>
          <label className="text-sm text-stone-200">
            Código de acceso
            <input
              required
              value={form.code}
              onChange={(event) => setForm((prev) => ({ ...prev, code: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white focus:border-meadow focus:outline-none focus:ring-2 focus:ring-meadow/30"
            />
          </label>
          <button
            type="submit"
            className="mt-2 rounded-xl bg-gradient-to-r from-meadow via-emerald-500 to-clay px-4 py-2 text-sm font-semibold text-white"
          >
            Registrar acceso
          </button>
        </form>
        <div className="glass-panel flex flex-col gap-4 rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-white">Manual de conducta</h2>
          <textarea
            value={draftManual}
            onChange={(event) => setDraftManual(event.target.value)}
            rows={14}
            className="min-h-[240px] w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm text-stone-100 focus:border-meadow focus:outline-none focus:ring-2 focus:ring-meadow/30"
          />
          <p className="text-xs text-stone-300">
            Las ediciones se sincronizarían con la base de datos y se reflejarían automáticamente en el dashboard.
          </p>
        </div>
      </section>
      <section className="glass-panel rounded-3xl p-6">
        <h2 className="text-xl font-semibold text-white">Actividad reciente</h2>
        <ul className="mt-4 space-y-2 text-sm text-stone-200/80">
          {logs.length === 0 ? (
            <li className="rounded-xl bg-white/5 px-3 py-2 text-stone-300">
              Aún no registraste acciones durante esta sesión.
            </li>
          ) : (
            logs.map((log, index) => (
              <li key={index} className="rounded-xl bg-white/5 px-3 py-2">
                {log}
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
