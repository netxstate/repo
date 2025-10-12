# NetX State – Nodo Regen Haus

Plataforma MVP para el ecosistema NetX State. Incluye un flujo de acceso por email + código y un dashboard privado para el nodo Regen Haus.

## 🚀 Stack

- [Next.js 14](https://nextjs.org/) con App Router
- [Tailwind CSS](https://tailwindcss.com/) para estilos
- Datos mockeados listos para integrarse con Supabase, Airtable o Strapi

## 🧭 Estructura principal

- `app/page.tsx`: landing + login y dashboard del nodo.
- `app/admin/page.tsx`: vista preliminar de administración.
- `data/mockData.ts`: fuente temporal de datos.
- `app/components/*`: componentes para secciones del dashboard.

## 🔐 Acceso de prueba

Usa cualquiera de los siguientes accesos de muestra para entrar:

| Email | Código |
| --- | --- |
| `sofia@netxstate.org` | `regen-108` |
| `lucas@netxstate.org` | `regen-144` |

## ▶️ Scripts

Instala dependencias y ejecuta el entorno de desarrollo:

```bash
npm install
npm run dev
```

> Nota: si no tienes acceso directo a Supabase/Airtable, los datos mock se mantienen en memoria mientras se integra el backend definitivo.
