/**
 * D-ID API Service
 * Genera videos de avatares realistas hablando con sincronización labial
 */

const DID_API_BASE = 'https://api.d-id.com';
const DID_API_KEY = import.meta.env.VITE_DID_API_KEY;

export interface CreateTalkRequest {
  source_url?: string; // URL de la imagen del avatar (opcional - usa default de D-ID)
  script: {
    type: 'text' | 'audio';
    input: string; // Texto que hablará el avatar
    provider?: {
      type: 'microsoft'; // Usar voces de Microsoft/Azure
      voice_id: string; // ID de voz (ej: es-PE-CamilaNeural)
    };
  };
  config?: {
    stitch?: boolean; // Unir clips (default: true)
    fluent?: boolean; // Movimientos fluidos (default: false)
  };
}

export interface CreateTalkResponse {
  id: string;
  status: 'created' | 'started' | 'done' | 'error';
  created_at: string;
  created_by: string;
}

export interface TalkStatus {
  id: string;
  status: 'created' | 'started' | 'done' | 'error';
  result_url?: string; // URL del video generado (cuando status === 'done')
  error?: {
    kind: string;
    description: string;
  };
  created_at: string;
  started_at?: string;
  completed_at?: string;
  duration?: number;
}

/**
 * Crea un nuevo "talk" (video del avatar hablando)
 */
export async function createTalk(request: CreateTalkRequest): Promise<CreateTalkResponse> {
  if (!DID_API_KEY) {
    throw new Error('VITE_DID_API_KEY no está configurada en .env');
  }

  console.log('[D-ID] Creando talk con texto:', request.script.input.substring(0, 50) + '...');
  console.log('[D-ID] API Key length:', DID_API_KEY.length);
  console.log('[D-ID] Request body:', JSON.stringify(request, null, 2));

  const response = await fetch(`${DID_API_BASE}/talks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'accept': 'application/json',
      'authorization': `Basic ${DID_API_KEY}`,
    },
    body: JSON.stringify(request),
  });

  console.log('[D-ID] Response status:', response.status);
  console.log('[D-ID] Response headers:', Object.fromEntries(response.headers.entries()));

  if (!response.ok) {
    const errorText = await response.text();
    console.error('[D-ID] ❌ Error completo:', errorText);
    console.error('[D-ID] ❌ Status code:', response.status);
    
    if (response.status === 401) {
      throw new Error('D-ID API: Autenticación fallida. Verifica tu API key en https://studio.d-id.com/account-settings');
    } else if (response.status === 402) {
      throw new Error('D-ID API: Sin créditos. Verifica tu plan en https://studio.d-id.com/account-settings');
    } else if (response.status === 400) {
      throw new Error(`D-ID API: Solicitud inválida - ${errorText}`);
    }
    
    throw new Error(`D-ID API error ${response.status}: ${errorText}`);
  }

  const data: CreateTalkResponse = await response.json();
  console.log('[D-ID] ✅ Talk creado con ID:', data.id);
  
  return data;
}

/**
 * Obtiene el estado de un talk
 */
export async function getTalkStatus(talkId: string): Promise<TalkStatus> {
  if (!DID_API_KEY) {
    throw new Error('VITE_DID_API_KEY no está configurada en .env');
  }

  const response = await fetch(`${DID_API_BASE}/talks/${talkId}`, {
    method: 'GET',
    headers: {
      'accept': 'application/json',
      'authorization': `Basic ${DID_API_KEY}`,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`D-ID API error: ${response.status} - ${errorText}`);
  }

  const data: TalkStatus = await response.json();
  return data;
}

/**
 * Espera hasta que el talk esté completo y devuelve la URL del video
 * Hace polling cada 2 segundos hasta que esté listo
 */
export async function waitForTalk(
  talkId: string,
  maxAttempts: number = 60, // 2 minutos máximo (60 * 2s)
  onProgress?: (status: TalkStatus) => void
): Promise<string> {
  console.log('[D-ID] Esperando a que el talk esté listo...');

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const status = await getTalkStatus(talkId);
    
    onProgress?.(status);

    if (status.status === 'done') {
      if (!status.result_url) {
        throw new Error('Talk completado pero sin result_url');
      }
      console.log('[D-ID] ✅ Talk completado! URL:', status.result_url);
      return status.result_url;
    }

    if (status.status === 'error') {
      const errorMsg = status.error?.description || 'Error desconocido';
      console.error('[D-ID] ❌ Error en talk:', errorMsg);
      throw new Error(`D-ID error: ${errorMsg}`);
    }

    console.log(`[D-ID] Estado: ${status.status} (intento ${attempt + 1}/${maxAttempts})`);

    // Esperar 2 segundos antes del siguiente intento
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  throw new Error('Timeout esperando a que D-ID genere el video');
}

/**
 * Función de alto nivel: genera un video del avatar hablando
 * @param text - Texto que el avatar dirá
 * @param voiceId - ID de voz de Microsoft/Azure (ej: es-PE-CamilaNeural)
 * @param sourceUrl - URL de imagen del avatar (opcional)
 * @returns URL del video generado
 */
export async function generateAvatarVideo(
  text: string,
  voiceId: string,
  sourceUrl?: string,
  onProgress?: (status: TalkStatus) => void
): Promise<string> {
  console.log('[D-ID] 🎬 Iniciando generación de video del avatar...');
  console.log('[D-ID] Texto:', text.substring(0, 100) + (text.length > 100 ? '...' : ''));
  console.log('[D-ID] Voz:', voiceId);

  // 1. Crear el talk
  const request: CreateTalkRequest = {
    script: {
      type: 'text',
      input: text,
      provider: {
        type: 'microsoft',
        voice_id: voiceId,
      },
    },
    config: {
      stitch: true,
      fluent: true,
    },
  };

  // Solo incluir source_url si se proporciona
  if (sourceUrl) {
    request.source_url = sourceUrl;
  }

  const createResponse = await createTalk(request);

  // 2. Esperar a que se complete
  const videoUrl = await waitForTalk(createResponse.id, 60, onProgress);

  console.log('[D-ID] ✅ Video generado exitosamente!');
  return videoUrl;
}
