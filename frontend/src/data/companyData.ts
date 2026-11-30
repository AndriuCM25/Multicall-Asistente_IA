import type { AboutBlock } from '../types';

export const companyData = {
  legalName: 'MULTICALL LEDS S.A.C.',
  shortName: 'MULTICALL LEDS',
  hero: {
    badge: 'Contact Center & Atención al Cliente',
    title: 'Conectamos personas, creamos oportunidades.',
    description:
      'Somos MULTICALL LEDS S.A.C., una empresa enfocada en brindar soluciones de contact center, atención al cliente y gestión comercial, conectando empresas con sus clientes a través de experiencias de comunicación.',
    primaryCta: 'Conoce nuestros servicios',
    secondaryCta: 'Contáctanos',
  },
  about: {
    intro:
      'Presentación corporativa de MULTICALL LEDS S.A.C. Los textos institucionales pueden editarse directamente desde src/data/companyData.ts conforme se incorpore información oficial adicional.',
    blocks: [
      {
        id: 'quienes-somos',
        title: 'Quiénes somos',
        description:
          'Somos MULTICALL LEDS S.A.C., una organización especializada en operaciones de contact center, orientación al usuario y gestión comercial. Trabajamos con equipos dedicados y procesos estructurados para ofrecer comunicaciones claras y oportunas. [Contenido editable]',
        iconName: 'Building2',
      },
      {
        id: 'propuesta-valor',
        title: 'Nuestra propuesta de valor',
        description:
          'Combinamos talento humano capacitado, seguimiento operativo cercano y herramientas tecnológicas modernas para respaldar cada campaña con orden, agilidad y consistencia en el servicio. [Contenido editable]',
        iconName: 'Sparkles',
      },
      {
        id: 'nuestro-compromiso',
        title: 'Nuestro compromiso',
        description:
          'Cuidamos cada punto de contacto con transparencia, respeto y responsabilidad, asegurando que la comunicación entre las marcas y sus usuarios sea clara, confiable y resolutiva. [Contenido editable]',
        iconName: 'ShieldCheck',
      },
      {
        id: 'enfoque-atencion',
        title: 'Nuestro enfoque de atención',
        description:
          'Priorizamos la escucha activa, el acompañamiento continuo y la mejora constante de nuestros flujos de atención para responder de forma efectiva tanto en canales telefónicos como digitales. [Contenido editable]',
        iconName: 'Headphones',
      },
    ] satisfies AboutBlock[],
  },
  contact: {
    email: 'correo@multicall-editable.com',
    phone: '+51 [Teléfono editable]',
    location: '[Dirección y ciudad editables]',
    schedule: '[Horario de atención editable]',
    isEditableNotice:
      'Los datos de contacto mostrados son editables y deben actualizarse con los canales oficiales vigentes de la empresa.',
    socialLinks: [
      { name: 'LinkedIn', href: '#contacto', status: 'Por configurar' },
      { name: 'Facebook', href: '#contacto', status: 'Por configurar' },
      { name: 'Instagram', href: '#contacto', status: 'Por configurar' },
    ],
  },
};
