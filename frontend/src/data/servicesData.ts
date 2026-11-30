import type { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'telemarketing-ventas',
    title: 'Telemarketing y ventas',
    visualTag: 'Gestión Comercial',
    description:
      'Asesoría comercial telefónica orientada a presentar productos y servicios con claridad, escucha activa y seguimiento responsable.',
    highlights: ['Comunicación consultiva', 'Registro ordenado de gestión'],
    iconName: 'TrendingUp',
  },
  {
    id: 'atencion-cliente',
    title: 'Atención al cliente',
    visualTag: 'Experiencia de Usuario',
    description:
      'Canales estructurados para atender consultas, solicitudes y requerimientos con trato cordial, empatía y enfoque resolutivo.',
    highlights: ['Protocolos claros de servicio', 'Seguimiento de solicitudes'],
    iconName: 'Headphones',
  },
  {
    id: 'soporte-orientacion',
    title: 'Soporte y orientación',
    visualTag: 'Asistencia Técnica y Guía',
    description:
      'Acompañamiento de primer nivel para resolver dudas frecuentes, explicar procedimientos básicos y orientar al usuario paso a paso.',
    highlights: ['Guía clara de procedimientos', 'Derivación ordenada según caso'],
    iconName: 'LifeBuoy',
  },
  {
    id: 'retencion-clientes',
    title: 'Retención de clientes',
    visualTag: 'Fidelización',
    description:
      'Escucha especializada para comprender las necesidades del cliente, atender oportunamente sus inquietudes y fortalecer su permanencia.',
    highlights: ['Atención preventiva', 'Identificación de necesidades'],
    iconName: 'UserCheck',
  },
  {
    id: 'gestion-campanas',
    title: 'Gestión de campañas',
    visualTag: 'Operación Dedicada',
    description:
      'Organización operativa de equipos por campaña, capacitación continua en producto y monitoreo constante de calidad de atención.',
    highlights: ['Supervisión en línea', 'Alineamiento con objetivos'],
    iconName: 'Megaphone',
  },
  {
    id: 'contactabilidad-seguimiento',
    title: 'Contactabilidad y seguimiento',
    visualTag: 'Continuidad Operativa',
    description:
      'Gestión ordenada de contactos, validaciones y acompañamiento posterior para mantener una comunicación continua y efectiva.',
    highlights: ['Trazabilidad de contactos', 'Confirmación oportuna'],
    iconName: 'PhoneCall',
  },
];
