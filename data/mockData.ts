export type MemberRole = 'Visitante' | 'Residente' | 'Anfitrión' | 'Colaborador';

export interface MemberProfile {
  id: string;
  name: string;
  location: string;
  role: MemberRole;
  avatar?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  body: string;
  image: string;
  publishedAt: string;
  source?: string;
}

export interface ConductSection {
  id: string;
  title: string;
  content: string;
}

export interface ProposalOption {
  id: string;
  label: string;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  closesAt: string;
  type: 'yes-no' | 'multi';
  options: ProposalOption[];
}

export interface NodeProfile {
  id: string;
  slug: string;
  name: string;
  description: string;
  location: string;
  host: {
    name: string;
    email: string;
    phone: string;
  };
  gallery: { id: string; title: string; image: string; description: string }[];
  amenities: string[];
  conductManual: ConductSection[];
  news: NewsItem[];
  proposals: Proposal[];
  members: MemberProfile[];
}

export interface UserAccount {
  id: string;
  email: string;
  accessCode: string;
  nodeId: string;
  name: string;
  lastLogin?: string;
}

export const users: UserAccount[] = [
  {
    id: 'user-1',
    email: 'sofia@netxstate.org',
    accessCode: 'regen-108',
    nodeId: 'node-regen-haus',
    name: 'Sofía Martínez',
    lastLogin: '2024-03-02T08:45:00Z'
  },
  {
    id: 'user-2',
    email: 'lucas@netxstate.org',
    accessCode: 'regen-144',
    nodeId: 'node-regen-haus',
    name: 'Lucas Ferreyra',
    lastLogin: '2024-03-01T19:20:00Z'
  }
];

export const regenHausNode: NodeProfile = {
  id: 'node-regen-haus',
  slug: 'regen-haus',
  name: 'Regen Haus',
  description:
    'Regen Haus es un hotel regenerativo que integra hospitalidad, aprendizaje y regeneración ambiental. Es un nodo vivo donde la tecnología se combina con la naturaleza para crear experiencias transformadoras.',
  location: 'Valle de Punilla, Córdoba, Argentina',
  host: {
    name: 'Valentina Ríos',
    email: 'valentina@regenhaus.eco',
    phone: '+54 9 351 555-0198'
  },
  gallery: [
    {
      id: 'gallery-1',
      title: 'Habitaciones bioclimáticas',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      description: 'Habitaciones con materiales naturales y vista al bosque nativo.'
    },
    {
      id: 'gallery-2',
      title: 'Laboratorio de biomateriales',
      image:
        'https://images.unsplash.com/photo-1529429617124-aee3a44897d4?auto=format&fit=crop&w=1200&q=80',
      description: 'Espacio colaborativo para experimentar con fibras locales y hongos.'
    },
    {
      id: 'gallery-3',
      title: 'Energía solar integrada',
      image:
        'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80',
      description: 'Paneles solares y techos vivos que equilibran producción y biodiversidad.'
    }
  ],
  amenities: [
    'Residencias regenerativas',
    'Cocina laboratorio con huerta biodinámica',
    'Senderos de restauración ecológica',
    'Laboratorio de innovación climática',
    'Residencia para artistas y científicos residentes'
  ],
  conductManual: [
    {
      id: 'conduct-1',
      title: 'Principios del nodo',
      content:
        'Cuidamos la tierra, a las personas y compartimos los excedentes. Toda actividad debe alinearse con los principios permaculturales y regenerativos.'
    },
    {
      id: 'conduct-2',
      title: 'Convivencia y hospitalidad',
      content:
        'Escuchamos activamente y celebramos la diversidad. Se espera que cada miembro sostenga espacios seguros, respetuosos y de aprendizaje mutuo.'
    },
    {
      id: 'conduct-3',
      title: 'Uso de recursos',
      content:
        'Los recursos del nodo se emplean de manera consciente. Las instalaciones deben dejarse en mejores condiciones que al inicio de cada actividad.'
    }
  ],
  news: [
    {
      id: 'news-1',
      title: 'Residencia biomaterial 2024',
      summary: 'Convocatoria para diseñadores y científicxs enfocada en fibras regenerativas.',
      body:
        'Abrimos la residencia anual para proyectos que exploren biomateriales desde un enfoque regenerativo. Se brindará mentoría de especialistas en micelio, fibras andinas y tintes naturales.',
      image:
        'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=1200&q=80',
      publishedAt: '2024-02-25T12:00:00Z',
      source: 'Notion / Regen Haus Feed'
    },
    {
      id: 'news-2',
      title: 'Círculo de gobernanza de marzo',
      summary: 'Reunión mensual para revisar acuerdos y distribuir nuevos roles temporales.',
      body:
        'El próximo círculo se realizará el 15 de marzo a las 18hs. Trabajaremos sobre el plan de restauración del arroyo y la integración de nuevos residentes temporales.',
      image:
        'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
      publishedAt: '2024-03-01T09:30:00Z'
    }
  ],
  proposals: [
    {
      id: 'proposal-1',
      title: 'Instalación de biodigestor comunitario',
      description:
        'Propuesta para cofinanciar e instalar un biodigestor modular que permita gestionar residuos orgánicos y generar biogás para la cocina laboratorio.',
      closesAt: '2024-03-20T20:00:00-03:00',
      type: 'yes-no',
      options: [
        { id: 'yes', label: 'Sí, avanzar con la instalación' },
        { id: 'no', label: 'No avanzar por el momento' }
      ]
    },
    {
      id: 'proposal-2',
      title: 'Programa de residencias en alianza con universidades',
      description:
        'Diseñar un programa que integre universidades latinoamericanas para prácticas regenerativas de 3 meses.',
      closesAt: '2024-03-30T23:59:59-03:00',
      type: 'multi',
      options: [
        { id: 'option-a', label: 'Avanzar con universidades argentinas' },
        { id: 'option-b', label: 'Avanzar con universidades internacionales' },
        { id: 'option-c', label: 'Co-diseñar con la comunidad antes de decidir' }
      ]
    }
  ],
  members: [
    {
      id: 'member-1',
      name: 'Iñaki Ruiz',
      location: 'Córdoba, Argentina',
      role: 'Anfitrión',
      avatar:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'member-2',
      name: 'Mayra Sosa',
      location: 'Montevideo, Uruguay',
      role: 'Residente',
      avatar:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'member-3',
      name: 'Tomás Valdivia',
      location: 'Santiago, Chile',
      role: 'Colaborador',
      avatar:
        'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'member-4',
      name: 'Laura Pacheco',
      location: 'Ciudad de México, México',
      role: 'Visitante'
    }
  ]
};

export const nodes: NodeProfile[] = [regenHausNode];
