import type { ConductSection } from '@/data/mockData';

export function ConductManual({ sections }: { sections: ConductSection[] }) {
  return (
    <section id="manual" className="section-card space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Manual de conducta</p>
        <h3 className="text-2xl font-semibold text-white">Acuerdos vivos</h3>
        <p className="text-sm text-stone-200/80">
          Estos acuerdos pueden ser editados desde el backoffice y se actualizan en tiempo real para toda la comunidad.
        </p>
      </header>
      <div className="space-y-4">
        {sections.map((section) => (
          <article key={section.id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h4 className="text-lg font-semibold text-white">{section.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-stone-100/90">{section.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
