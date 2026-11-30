import { DefaultAzureCredential } from '@azure/identity';
import fetch from 'node-fetch';

/**
 * Cliente simplificado para Azure AI Foundry Agents
 * Usa DefaultAzureCredential para autenticación (requiere 'az login' o variables de entorno)
 * Implementa el OpenAI Responses API format
 */
export class AzureAgentClient {
  constructor(endpoint) {
    this.endpoint = endpoint.replace(/\/+$/, '');
    this.credential = new DefaultAzureCredential();
    this.tokenCache = null;
    this.tokenExpiry = null;
  }

  async getAccessToken() {
    // Reutilizar token si aún es válido
    if (this.tokenCache && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.tokenCache;
    }

    try {
      // Usar el scope correcto para Azure AI Foundry
      const tokenResponse = await this.credential.getToken(
        'https://ai.azure.com/.default'
      );
      
      this.tokenCache = tokenResponse.token;
      // Renovar 5 minutos antes de expirar
      this.tokenExpiry = Date.now() + (tokenResponse.expiresOnTimestamp - Date.now() - 300000);
      
      return this.tokenCache;
    } catch (error) {
      console.error('❌ Error obteniendo token de Azure:', error.message);
      throw new Error(
        'No se pudo autenticar con Azure. Asegúrate de haber ejecutado "az login" o configurado las credenciales.'
      );
    }
  }

  async createConversation() {
    const token = await this.getAccessToken();
    
    // Crear una conversación - probando diferentes formatos
    const versions = [
      '2026-01-01-preview',
      '2025-02-01-preview',
      '2024-10-01',
      '2024-07-01',
      '2024-02-15-preview'
    ];
    
    let lastError = null;
    for (const version of versions) {
      try {
        const url = `${this.endpoint}/openai/conversations?api-version=${version}`;
        console.log(`  Intentando api-version: ${version}`);
        
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({})
        });

        if (response.ok) {
          console.log(`  ✅ Versión correcta encontrada: ${version}`);
          return await response.json();
        }
        
        lastError = await response.text();
      } catch (err) {
        lastError = err.message;
      }
    }
    
    throw new Error(`No se encontró una versión válida de API. Último error: ${lastError}`);
  }

  async sendMessage(conversationId, agentName, userMessage) {
    const token = await this.getAccessToken();
    
    // Usar el OpenAI Responses API format
    const url = `${this.endpoint}/openai/responses?api-version=2024-10-01-preview`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversation: conversationId,
        agent_reference: agentName,
        input: [
          {
            role: 'user',
            content: userMessage
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error enviando mensaje (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    return data;
  }

  async queryAgent(agentName, message, conversationId = null) {
    try {
      // Crear conversación si no existe
      let activeConversationId = conversationId;
      if (!activeConversationId) {
        console.log('📝 Creando nueva conversación...');
        const conversation = await this.createConversation();
        activeConversationId = conversation.id;
        console.log('✅ Conversación creada:', activeConversationId);
      }

      // Enviar mensaje
      console.log('💬 Enviando mensaje al agente:', agentName);
      const response = await this.sendMessage(activeConversationId, agentName, message);
      
      // Extraer el texto de respuesta
      const outputText = response.output_text || response.output || response.choices?.[0]?.message?.content || '';
      
      return {
        reply: outputText,
        threadId: activeConversationId
      };
    } catch (error) {
      console.error('❌ Error en queryAgent:', error.message);
      throw error;
    }
  }
}
