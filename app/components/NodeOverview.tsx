import Image from 'next/image';
import type { NodeProfile } from '@/data/mockData';

export function NodeOverview({ node }: { node: NodeProfile }) {
  return (
    <section id="informacion" className="section-card space-y-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Información general</p>
        <h3 className="text-2xl font-semibold text-white">{node.name}</h3>
        <p className="text-sm text-stone-200/80">{node.description}</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-200/80">
              Ubicación
            </h4>
            <p className="text-sm text-stone-100">{node.location}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-200/80">
              Amenities clave
            </h4>
            <ul className="mt-2 grid gap-2 text-sm text-stone-100">
              {node.amenities.map((amenity) => (
                <li key={amenity} className="rounded-xl bg-white/5 px-3 py-2 text-stone-100">
                  {amenity}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-200/80">
            Galería
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {node.gallery.map((item) => (
              <figure key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={260}
                  className="h-32 w-full object-cover transition duration-500 hover:scale-105"
                />
                <figcaption className="p-3 text-xs text-stone-100">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-[11px] text-stone-200/80">{item.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
