'use client';

import { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { NodeDashboard } from './components/NodeDashboard';
import { regenHausNode, users, type UserAccount } from '@/data/mockData';

export default function HomePage() {
  const [activeUser, setActiveUser] = useState<UserAccount | null>(null);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      {!activeUser ? (
        <div className="flex w-full max-w-5xl flex-col gap-12 md:flex-row md:items-center md:justify-between">
          <div className="flex-1 space-y-6 text-stone-100">
            <p className="text-sm uppercase tracking-[0.4em] text-stone-300">NetX State</p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
              Plataforma del nodo Regen Haus
            </h1>
            <p className="text-base text-stone-200/80">
              Bienvenida al portal privado para la comunidad de NetX State. Aquí podrás conocer las últimas noticias,
              actualizaciones y propuestas del nodo Regen Haus, además de acceder al manual de convivencia y la red de miembros.
            </p>
            <ul className="grid gap-3 text-sm text-stone-200/80">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-meadow"></span>
                Acceso mediante email y código único para miembros validados.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-meadow"></span>
                Integración lista para conectarse con bases de datos como Supabase o Airtable.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-meadow"></span>
                Diseño inspirado en futurismo natural, totalmente responsive.
              </li>
            </ul>
          </div>
          <LoginForm onAuthSuccess={setActiveUser} users={users} />
        </div>
      ) : (
        <NodeDashboard node={regenHausNode} user={activeUser} />
      )}
    </div>
  );
}
