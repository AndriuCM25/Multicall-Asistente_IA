import type { CampaignItem } from '../types';

/**
 * Información editable de campañas.
 * Regla: No afirmar alianzas, autorizaciones ni representaciones no confirmadas.
 */
export const campaignsData: CampaignItem[] = [
  {
    id: 'campana-claro',
    brandName: 'CLARO',
    badge: 'Campaña Destacada · Contenido Editable',
    isFeatured: true,
    theme: 'claro',
    tagline: 'Conectividad Hogar, Planes Móviles y Servicios Digitales',
    description:
      'Módulo corporativo dedicado a presentar la campaña comercial y de orientación enfocada en servicios de telecomunicaciones Claro. Permite explorar categorías referenciales e interactuar con los asistentes virtuales configurados en Azure AI Foundry.',
    disclaimer:
      'Texto editable de referencia. No implica representación oficial exclusiva ni confirma acuerdos comerciales no publicados formalmente.',
    serviceCategories: [
      'Internet Hogar',
      'Planes Móviles',
      'Servicios Adicionales',
      'Orientación y Soporte al Usuario',
    ],
    statusNote: 'Vitrina informativa e integración preparada para Asistente de Ventas y Soporte Claro',
    imageUrl: '/images/claro-campaign-banner.jpg',
    imageAlt: 'Bienvenido a la familia FullClaro - Campaña Claro',
  },
  {
    id: 'campana-expansion',
    brandName: 'Nuevas Campañas Empresariales',
    badge: 'Estructura Modular Escalable',
    isFeatured: false,
    theme: 'corporate',
    tagline: 'Arquitectura lista para incorporar nuevas marcas y operaciones BPO',
    description:
      'Nuestra plataforma permite añadir nuevas líneas de campaña corporativa conforme se integren nuevos proyectos en telecomunicaciones, servicios o atención al cliente.',
    disclaimer: 'Bloque extensible desde src/data/campaignsData.ts.',
    serviceCategories: [
      'Células Comerciales',
      'Mesas de Atención al Cliente',
      'Soporte Multicanal',
    ],
    statusNote: 'Disponible para futuras incorporaciones',
  },
];
