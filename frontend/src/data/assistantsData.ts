import type { AssistantDefinition, AssistantRole } from '../types';

export const assistantsData: Record<AssistantRole, AssistantDefinition> = {
  ventas: {
    role: 'ventas',
    title: 'ASISTENTE DE VENTAS CLARO',
    subtitle: 'Agente de Ventas en Azure AI Foundry',
    description:
      'Orienta sobre planes Claro, servicios disponibles, promociones cargadas, características y preguntas frecuentes comerciales.',
    welcomeMessage:
      '¡Hola! Soy el Asistente de Ventas Claro. Cuando la conexión con Microsoft Azure AI Foundry esté habilitada, responderé tus consultas sobre planes, promociones y servicios.',
    capabilities: [
      'Responder preguntas sobre planes Claro',
      'Explicar servicios y características',
      'Orientar sobre promociones disponibles',
      'Ayudar a identificar la opción más adecuada',
    ],
  },
  soporte: {
    role: 'soporte',
    title: 'ASISTENTE DE SOPORTE CLARO',
    subtitle: 'Agente de Soporte en Azure AI Foundry',
    description:
      'Ayuda con preguntas frecuentes, orientación sobre servicios Claro, procedimientos básicos y dudas comunes.',
    welcomeMessage:
      '¡Hola! Soy el Asistente de Soporte Claro. Una vez conectado el agente en Microsoft Azure AI Foundry, podré ayudarte con tus consultas y procedimientos.',
    capabilities: [
      'Responder preguntas frecuentes',
      'Brindar orientación sobre servicios Claro',
      'Explicar procedimientos básicos',
      'Orientar al usuario cuando requiera escalamiento',
    ],
  },
};
