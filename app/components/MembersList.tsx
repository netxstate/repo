import Image from 'next/image';
import type { MemberProfile } from '@/data/mockData';

const roleColors: Record<MemberProfile['role'], string> = {
  Visitante: 'bg-stone/10 text-stone-100',
  Residente: 'bg-meadow/20 text-white',
  Anfitrión: 'bg-clay/25 text-white',
  Colaborador: 'bg-forest/30 text-stone-100'
};

export function MembersList({ members }: { members: MemberProfile[] }) {
  return (
    <section id="miembros" className="section-card space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Miembros del nodo</p>
        <h3 className="text-2xl font-semibold text-white">Comunidad activa</h3>
        <p className="text-sm text-stone-200/80">
          Este listado es privado para quienes acceden al nodo. Mantiene visibilidad de roles sin exponer datos sensibles.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {members.map((member) => (
          <article key={member.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            {member.avatar ? (
              <Image
                src={member.avatar}
                alt={member.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5 text-lg font-semibold text-white">
                {member.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 space-y-1">
              <p className="text-base font-semibold text-white">{member.name}</p>
              <p className="text-sm text-stone-200/80">{member.location}</p>
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${roleColors[member.role]}`}>
                {member.role}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
