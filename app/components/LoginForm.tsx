'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import type { UserAccount } from '@/data/mockData';

export interface LoginFormProps {
  onAuthSuccess: (user: UserAccount) => void;
  users: UserAccount[];
}

export function LoginForm({ onAuthSuccess, users }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 500));

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedCode = code.trim();
    const match = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail && user.accessCode === normalizedCode
    );

    if (!match) {
      setError('No encontramos un usuario con ese email y código. Por favor revisa los datos.');
      setIsLoading(false);
      return;
    }

    onAuthSuccess(match);
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel flex w-full max-w-md flex-col gap-6 rounded-3xl p-8 text-stone-100">
      <header className="space-y-2 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-stone-300">NetX State</p>
        <h1 className="text-3xl font-semibold text-white">Nodo Regen Haus</h1>
        <p className="text-sm text-stone-300">
          Accede con tu email y código personal para ingresar al ecosistema regenerativo.
        </p>
      </header>
      <label className="flex flex-col gap-2 text-left text-sm">
        <span className="uppercase tracking-wide text-stone-200">Email</span>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@netxstate.org"
          className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-stone-300 focus:border-meadow focus:outline-none focus:ring-2 focus:ring-meadow/40"
        />
      </label>
      <label className="flex flex-col gap-2 text-left text-sm">
        <span className="uppercase tracking-wide text-stone-200">Código de acceso</span>
        <input
          type="text"
          required
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="ej. regen-108"
          className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-stone-300 focus:border-meadow focus:outline-none focus:ring-2 focus:ring-meadow/40"
        />
      </label>
      {error ? (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-100">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isLoading}
        className={clsx(
          'w-full rounded-xl bg-gradient-to-r from-meadow via-emerald-500 to-clay px-4 py-3 text-lg font-semibold text-white transition hover:opacity-90',
          isLoading && 'cursor-not-allowed opacity-70'
        )}
      >
        {isLoading ? 'Validando acceso…' : 'Ingresar al nodo'}
      </button>
      <p className="text-center text-xs text-stone-300">
        Si necesitas soporte escribe a <span className="font-medium text-white">comunidad@netxstate.org</span>
      </p>
    </form>
  );
}
