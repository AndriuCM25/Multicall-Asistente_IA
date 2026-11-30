import type { ClaroPromotion, PromotionCategory } from '../types';

export const promotionFilterCategories: Array<'Todas' | PromotionCategory> = [
  'Todas',
  'Internet Hogar',
  'Planes Móviles',
  'Servicios Adicionales',
];

/**
 * Promoción destacada FullClaro con imagen y detalle informativo.
 * Los beneficios están sujetos a planes participantes, cobertura y condiciones vigentes de Claro.
 */
export const featuredFullClaroPromotion: ClaroPromotion = {
  id: 'promo-fullclaro',
  category: 'Servicios Adicionales',
  name: '¡FullClaro! — Beneficios por combinar Hogar + Móvil',
  badge: 'Beneficio Convergente',
  isFeatured: true,
  imageUrl: '/images/fullclaro-promo.jpg',
  imageAlt: 'Descubre los beneficios de ser FullClaro - Claro Hogar y Móvil Postpago',
  description:
    'Beneficio de convergencia que potencia tus servicios al unir un plan activo de Internet Hogar Claro y una línea Móvil Postpago Max participante bajo el mismo titular, sin costo adicional en tu tarifa mensual.',
  priceLabel: 'Sin costo adicional',
  priceNote: 'Aplica al combinar Internet Hogar + Postpago Max participantes',
  visualTag: 'FULLCLARO',
  features: [
    'Mayor velocidad en Internet Hogar (bono o duplicación según tecnología HFC/Fibra y plan contratado)',
    'Hasta 50% más de Gigas en tu plan Móvil Postpago Max (extensible hasta en 5 líneas bajo el mismo titular)',
    'Acceso a Claro Música Premium sin costo adicional y beneficios exclusivos en Claro Club',
    'Descuentos promocionales en renovación o adquisición de equipos en planes participantes',
  ],
  requirements: [
    'Contar con un servicio Claro Hogar activo (1 Play, 2 Play o 3 Play en cobertura HFC o Fibra Óptica).',
    'Tener al menos una línea Móvil Postpago Max participante activa (prepago no califica directamente).',
    'Ambos servicios deben figurar bajo el mismo titular y documento de identidad (DNI, CE, Pasaporte o RUC).',
  ],
  activationSteps: [
    'Verifica que tu servicio Hogar y tu línea Postpago estén registrados a nombre del mismo titular.',
    'Solicita la activación desde Mi Claro App, la sección FullClaro en la web oficial o llamando al 123.',
    'Los beneficios suelen verse reflejados dentro de las 24 a 48 horas posteriores a la validación.',
  ],
};

/**
 * Tarjetas demostrativas de promociones por categoría.
 * IMPORTANTE: No se incluyen precios, velocidades ni descuentos inventados para las plantillas editables.
 */
export const promotionsData: ClaroPromotion[] = [
  {
    id: 'demo-internet-hogar-1',
    category: 'Internet Hogar',
    name: 'Internet Hogar — Plantilla Referencial 1',
    badge: 'Dato demostrativo',
    description:
      'Espacio preparado para mostrar un plan de conectividad fija residencial una vez confirmadas sus condiciones oficiales.',
    priceLabel: 'Precio por definir',
    priceNote: 'Ejemplo editable · Sin tarifa real cargada',
    features: [
      'Velocidad de conexión: [Por confirmar según cobertura]',
      'Equipamiento Wi-Fi: [Según condiciones vigentes]',
      'Disponibilidad sujeta a validación de dirección',
    ],
    visualTag: 'INTERNET HOGAR',
  },
  {
    id: 'demo-internet-hogar-2',
    category: 'Internet Hogar',
    name: 'Hogar Conectado — Plantilla Referencial 2',
    badge: 'Dato demostrativo',
    description:
      'Estructura visual destinada a presentar paquetes convergentes o combinaciones de internet fijo según campaña vigente.',
    priceLabel: 'Precio por definir',
    priceNote: 'Ejemplo editable · Sin tarifa real cargada',
    features: [
      'Componentes del paquete: [Por actualizar]',
      'Beneficios promocionales: [Sujeto a vigencia oficial]',
      'Cobertura técnica previa validación',
    ],
    visualTag: 'PAQUETE HOGAR',
  },
  {
    id: 'demo-planes-moviles-1',
    category: 'Planes Móviles',
    name: 'Plan Móvil — Plantilla Referencial 1',
    badge: 'Dato demostrativo',
    description:
      'Tarjeta de muestra para presentar planes móviles postpago, portabilidad o línea nueva con su tarifario oficial.',
    priceLabel: 'Precio por definir',
    priceNote: 'Ejemplo editable · Sin tarifa real cargada',
    features: [
      'Cuota de datos y llamadas: [Por confirmar]',
      'Modalidad: [Línea nueva / Portabilidad]',
      'Condiciones sujetas a portafolio oficial',
    ],
    visualTag: 'PLAN MÓVIL',
  },
  {
    id: 'demo-planes-moviles-2',
    category: 'Planes Móviles',
    name: 'Plan Móvil — Plantilla Referencial 2',
    badge: 'Dato demostrativo',
    description:
      'Formato editable para destacar opciones de renovación, migración o planes móviles de mayor capacidad.',
    priceLabel: 'Precio por definir',
    priceNote: 'Ejemplo editable · Sin tarifa real cargada',
    features: [
      'Capacidad y aplicaciones: [Por confirmar]',
      'Evaluación según modalidad de contratación',
      'Información actualizada mediante agente IA',
    ],
    visualTag: 'PORTABILIDAD / RENOVACIÓN',
  },
  {
    id: 'demo-servicios-adicionales-1',
    category: 'Servicios Adicionales',
    name: 'Servicios Adicionales — Plantilla Referencial',
    badge: 'Dato demostrativo',
    description:
      'Espacio reservado para complementos de conectividad, extensores Wi-Fi o servicios digitales adicionales vigentes.',
    priceLabel: 'Precio por definir',
    priceNote: 'Ejemplo editable · Sin tarifa real cargada',
    features: [
      'Detalle del complemento: [Por confirmar]',
      'Compatibilidad con servicios activos',
      'Condiciones según campaña vigente',
    ],
    visualTag: 'SERVICIO ADICIONAL',
  },
];
