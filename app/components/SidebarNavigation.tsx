const sections = [
  { id: 'informacion', label: 'Inicio' },
  { id: 'noticias', label: 'Noticias' },
  { id: 'manual', label: 'Manual' },
  { id: 'votaciones', label: 'Votaciones' },
  { id: 'miembros', label: 'Miembros' }
];

export function SidebarNavigation() {
  return (
    <nav className="space-y-2">
      <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Secciones</p>
      <ul className="flex flex-wrap gap-2 md:flex-col">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="inline-flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-stone-100 transition hover:border-meadow/30 hover:bg-meadow/10"
            >
              {section.label}
              <span aria-hidden>→</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
