import { getAgentIdByRole, getAzureConfigState } from '../../config/azure';
import type { AssistantRole } from '../../types';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

export interface AgentSessionThreads {
  ventas: string | null;
  soporte: string | null;
}

export interface AgentQueryParams {
  role: AssistantRole;
  message: string;
  threadId: string | null;
}

export interface AgentQueryResult {
  reply: string;
  threadId: string;
}

export class AzureAgentNotConfiguredError extends Error {
  readonly code: 'DISABLED' | 'MISSING_CONFIG' | 'AUTH_REQUIRED' | 'NETWORK_OR_CORS';

  constructor(
    code: 'DISABLED' | 'MISSING_CONFIG' | 'AUTH_REQUIRED' | 'NETWORK_OR_CORS',
    message: string
  ) {
    super(message);
    this.name = 'AzureAgentNotConfiguredError';
    this.code = code;
  }
}

/**
 * Construye los encabezados para peticiones al backend.
 * El backend maneja la autenticación con Azure de forma segura.
 */
function buildRequestHeaders(): HeadersInit {
  return {
    'Content-Type': 'application/json',
  };
}

/**
 * Verifica antes de llamar a Azure si el agente solicitado cuenta con configuración mínima.
 */
export function validateAgentConnection(role: AssistantRole): {
  ready: boolean;
  reason?: string;
  code?: 'DISABLED' | 'MISSING_CONFIG';
} {
  const state = getAzureConfigState();

  if (!state.aiEnabled) {
    return {
      ready: false,
      code: 'DISABLED',
      reason: 'El asistente de IA está deshabilitado mediante VITE_AI_ENABLED=false.',
    };
  }

  const agentId = getAgentIdByRole(role);
  const missingForRole: string[] = [];

  if (!state.isEndpointConfigured) {
    missingForRole.push('VITE_BACKEND_URL');
  }
  if (!agentId) {
    missingForRole.push(
      role === 'ventas' ? 'VITE_AZURE_VENTAS_AGENT_ID' : 'VITE_AZURE_SOPORTE_AGENT_ID'
    );
  }

  if (missingForRole.length > 0) {
    return {
      ready: false,
      code: 'MISSING_CONFIG',
      reason: `Falta configurar en .env: ${missingForRole.join(', ')}.`,
    };
  }

  return { ready: true };
}

/**
 * Envía una consulta al agente correspondiente de Microsoft Azure AI Foundry
 * a través del backend seguro que maneja la autenticación.
 */
export async function sendMessageToAzureAgent({
  role,
  message,
  threadId,
}: AgentQueryParams): Promise<AgentQueryResult> {
  const validation = validateAgentConnection(role);
  if (!validation.ready) {
    throw new AzureAgentNotConfiguredError(
      validation.code ?? 'MISSING_CONFIG',
      validation.reason ?? 'Configuración de Azure AI Foundry incompleta.'
    );
  }

  const agentId = getAgentIdByRole(role);
  const headers = buildRequestHeaders();

  try {
    // Enviar al backend que maneja toda la comunicación con Azure
    // IMPORTANTE: Enviar tanto agentId como role para validación
    const response = await fetch(`${BACKEND_URL}/api/agent/message`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        role,  // Enviar el role explícitamente
        agentId,
        message,
        threadId,
      }),
    });

    if (response.status === 401 || response.status === 403) {
      throw new AzureAgentNotConfiguredError(
        'AUTH_REQUIRED',
        'El backend rechazó la solicitud. Verifica que el servidor esté configurado correctamente.'
      );
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || errorData.message || `Error del servidor backend (${response.status}).`
      );
    }

    const result = (await response.json()) as AgentQueryResult;
    
    if (!result.reply) {
      throw new Error('El agente completó la ejecución pero no devolvió texto legible.');
    }

    return result;
  } catch (error) {
    if (error instanceof AzureAgentNotConfiguredError) {
      throw error;
    }
    if (error instanceof TypeError) {
      throw new AzureAgentNotConfiguredError(
        'NETWORK_OR_CORS',
        'No fue posible conectar con el servidor backend. Asegúrate de que esté ejecutándose en http://localhost:3001'
      );
    }
    throw error;
  }
}
