import Image from 'next/image';
import type { NewsItem } from '@/data/mockData';

export function NewsFeed({ news }: { news: NewsItem[] }) {
  return (
    <section id="noticias" className="section-card space-y-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-300">Noticias y actualizaciones</p>
        <h3 className="text-2xl font-semibold text-white">Movimiento semanal</h3>
        <p className="text-sm text-stone-200/80">
          Integración con Notion, Airtable o Strapi posible vía API. Para el MVP se muestra un feed curado.
        </p>
      </header>
      <div className="grid gap-4">
        {news.map((item) => (
          <article key={item.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 md:flex-row">
            <div className="md:w-48">
              <Image
                src={item.image}
                alt={item.title}
                width={320}
                height={200}
                className="h-40 w-full rounded-xl object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <div className="space-y-1">
                <time className="text-xs uppercase tracking-[0.3em] text-stone-300">
                  {new Date(item.publishedAt).toLocaleDateString('es-AR', {
                    dateStyle: 'medium'
                  })}
                </time>
                <h4 className="text-xl font-semibold text-white">{item.title}</h4>
                <p className="text-sm text-stone-100/90">{item.summary}</p>
              </div>
              <p className="text-sm text-stone-200/80">{item.body}</p>
              {item.source ? (
                <p className="text-xs text-stone-400">Fuente: {item.source}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
