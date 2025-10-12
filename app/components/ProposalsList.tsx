'use client';

import { useState } from 'react';
import type { Proposal } from '@/data/mockData';

export function ProposalsList({ proposals }: { proposals: Proposal[] }) {
  const [responses, setResponses] = useState<Record<string, string>>({});

  const handleVote = (proposalId: string, optionId: string) => {
    setResponses((prev) => ({ ...prev, [proposalId]: optionId }));
  };

  return (
    <section id="votaciones" className="section-card space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Votaciones y propuestas</p>
        <h3 className="text-2xl font-semibold text-white">Gobernanza participativa</h3>
        <p className="text-sm text-stone-200/80">
          En esta primera versión las votaciones quedan registradas localmente. El MVP está listo para conectarse con Airtable
          o Supabase.
        </p>
      </header>
      <div className="space-y-4">
        {proposals.map((proposal) => (
          <article key={proposal.id} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <header className="space-y-1">
              <h4 className="text-xl font-semibold text-white">{proposal.title}</h4>
              <p className="text-sm text-stone-100/85">{proposal.description}</p>
              <p className="text-xs text-stone-300">
                Cierra el {new Date(proposal.closesAt).toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short' })}
              </p>
            </header>
            <div className="grid gap-2 md:grid-cols-2">
              {proposal.options.map((option) => {
                const isActive = responses[proposal.id] === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleVote(proposal.id, option.id)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                      isActive
                        ? 'border-meadow bg-meadow/20 text-white shadow-inner shadow-meadow/30'
                        : 'border-white/20 bg-white/5 text-stone-100 hover:border-meadow/40 hover:bg-meadow/10'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            {responses[proposal.id] ? (
              <p className="text-xs text-meadow-200">
                Tu voto registrado: <span className="font-semibold">{responses[proposal.id]}</span> (solo visible para ti en esta demo)
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
