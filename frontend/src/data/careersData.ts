import type { JobOpportunity } from '../types';

export const careersData = {
  title: 'Forma parte de nuestro equipo.',
  description:
    'Buscamos personas con ganas de aprender, crecer profesionalmente y desarrollar sus habilidades en el área de atención al cliente y gestión comercial.',
  highlights: [
    'Espacio orientado al aprendizaje continuo en comunicación y servicio.',
    'Acompañamiento operativo y seguimiento cercano en cada etapa.',
    'Oportunidades en áreas comerciales, atención al usuario y soporte.',
  ],
  positions: [
    {
      id: 'asesor-comercial',
      title: 'Asesor(a) Comercial / Telemarketing',
      area: 'Gestión Comercial',
      summary:
        'Orientación comercial a clientes, presentación clara de opciones y seguimiento de solicitudes.',
    },
    {
      id: 'ejecutivo-atencion',
      title: 'Ejecutivo(a) de Atención al Cliente',
      area: 'Atención al Usuario',
      summary:
        'Resolución de consultas, acompañamiento empático y registro ordenado de requerimientos.',
    },
    {
      id: 'soporte-orientacion',
      title: 'Especialista de Soporte y Orientación',
      area: 'Soporte al Cliente',
      summary:
        'Guía paso a paso sobre consultas frecuentes, procedimientos básicos y seguimiento.',
    },
  ] satisfies JobOpportunity[],
};
