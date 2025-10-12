import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NetX State | Regen Haus Node',
  description:
    'Portal digital para la comunidad de NetX State con foco en el nodo Regen Haus.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-b from-forest via-emerald-900 to-stone/60 text-stone-950">
        <div className="min-h-screen w-full bg-gradient-to-b from-emerald-900/50 via-forest/30 to-stone/40">
          {children}
        </div>
      </body>
    </html>
  );
}
