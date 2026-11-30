import type { AssistantRole, AzureConfigState } from '../types';

/**
 * Centraliza la lectura y validación de variables de entorno públicas de Vite.
 *
 * IMPORTANTE DE SEGURIDAD:
 * - Las variables VITE_* son visibles en el código compilado del navegador.
 * - Nunca colocar API Keys, Client Secrets ni Connection Strings privados en .env del frontend.
 * - Para acceso público anónimo desde navegadores hacia Azure AI Foundry / Azure AI Speech,
 *   Microsoft requiere autenticación Entra ID o un intermediario seguro que emita tokens efímeros.
 */
function readEnvString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function readEnvBoolean(value: unknown, fallback: boolean): boolean {
  if (typeof value !== 'string') return fallback;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'true') return true;
  if (normalized === 'false') return false;
  return fallback;
}

export const azureEnv = {
  backendUrl: readEnvString(import.meta.env.VITE_BACKEND_URL),
  ventasAgentId: readEnvString(import.meta.env.VITE_AZURE_VENTAS_AGENT_ID),
  soporteAgentId: readEnvString(import.meta.env.VITE_AZURE_SOPORTE_AGENT_ID),
  speechKey: readEnvString(import.meta.env.VITE_SPEECH_KEY),
  speechRegion: readEnvString(import.meta.env.VITE_SPEECH_REGION),
  avatarCharacter: readEnvString(import.meta.env.VITE_AVATAR_CHARACTER),
  avatarStyle: readEnvString(import.meta.env.VITE_AVATAR_STYLE),
  avatarVoice: readEnvString(import.meta.env.VITE_AVATAR_VOICE),
  aiEnabled: readEnvBoolean(import.meta.env.VITE_AI_ENABLED, true),
  voiceEnabled: readEnvBoolean(import.meta.env.VITE_AI_VOICE_ENABLED, true),
} as const;

export function getAzureConfigState(): AzureConfigState {
  const missingVariables: string[] = [];

  if (!azureEnv.backendUrl) missingVariables.push('VITE_BACKEND_URL');
  if (!azureEnv.ventasAgentId) missingVariables.push('VITE_AZURE_VENTAS_AGENT_ID');
  if (!azureEnv.soporteAgentId) missingVariables.push('VITE_AZURE_SOPORTE_AGENT_ID');
  if (!azureEnv.speechRegion) missingVariables.push('VITE_SPEECH_REGION');

  return {
    projectEndpoint: azureEnv.backendUrl,
    ventasAgentId: azureEnv.ventasAgentId,
    soporteAgentId: azureEnv.soporteAgentId,
    speechRegion: azureEnv.speechRegion,
    aiEnabled: azureEnv.aiEnabled,
    voiceEnabled: azureEnv.voiceEnabled,
    isEndpointConfigured: Boolean(azureEnv.backendUrl),
    isVentasAgentConfigured: Boolean(azureEnv.ventasAgentId),
    isSoporteAgentConfigured: Boolean(azureEnv.soporteAgentId),
    isSpeechRegionConfigured: Boolean(azureEnv.speechRegion),
    missingVariables,
  };
}

export function getAgentIdByRole(role: AssistantRole): string {
  return role === 'ventas' ? azureEnv.ventasAgentId : azureEnv.soporteAgentId;
}

export function isAgentReady(role: AssistantRole): boolean {
  const state = getAzureConfigState();
  if (!state.aiEnabled || !state.isEndpointConfigured) return false;
  return role === 'ventas' ? state.isVentasAgentConfigured : state.isSoporteAgentConfigured;
}

export function getBackendUrl(): string {
  return azureEnv.backendUrl || 'http://localhost:3001';
}
