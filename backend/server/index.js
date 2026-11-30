import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import { AzureAgentClient } from './azure-agent-client.js';

// Cargar variables de entorno
config();

const app = express();
const PORT = process.env.SERVER_PORT || 3001;

// Configuración de CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Configuración de Azure AI Foundry
const AZURE_PROJECT_ENDPOINT = process.env.AZURE_PROJECT_ENDPOINT;
const VENTAS_AGENT_NAME = process.env.AZURE_VENTAS_AGENT_NAME || 'agente-ventas-multicall';
const SOPORTE_AGENT_NAME = process.env.AZURE_SOPORTE_AGENT_NAME || 'agente-soporte-multicall';

// Validar configuración
if (!AZURE_PROJECT_ENDPOINT) {
  console.error('❌ ERROR: Falta AZURE_PROJECT_ENDPOINT en .env');
  process.exit(1);
}

// Inicializar cliente de Azure
const azureClient = new AzureAgentClient(AZURE_PROJECT_ENDPOINT);

console.log('🔐 Usando DefaultAzureCredential para autenticación');
console.log('💡 Asegúrate de haber ejecutado "az login" antes de iniciar el servidor\n');

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    endpoint: AZURE_PROJECT_ENDPOINT,
    agents: {
      ventas: VENTAS_AGENT_NAME,
      soporte: SOPORTE_AGENT_NAME
    }
  });
});

// Mapeo de role a agent name
function getAgentName(role) {
  return role === 'ventas' ? VENTAS_AGENT_NAME : SOPORTE_AGENT_NAME;
}

// Endpoint consolidado para enviar mensajes al agente
app.post('/api/agent/message', async (req, res) => {
  const { agentId, message, threadId, role } = req.body;

  if ((!agentId && !role) || !message) {
    return res.status(400).json({ 
      error: 'Se requiere "agentId" o "role" y "message"' 
    });
  }

  const agentName = agentId || getAgentName(role);

  try {
    console.log(`\n🤖 Consulta al agente: ${agentName}`);
    console.log(`💬 Mensaje: ${message.substring(0, 60)}...`);
    
    const result = await azureClient.queryAgent(agentName, message, threadId);
    
    console.log(`✅ Respuesta recibida (${result.reply.length} caracteres)`);
    
    res.json(result);
  } catch (error) {
    console.error('❌ Error procesando mensaje:', error.message);
    
    let errorMessage = 'Error al comunicarse con Azure AI Foundry';
    let statusCode = 500;
    
    if (error.message.includes('autenticar')) {
      errorMessage = 'Error de autenticación. Ejecuta "az login" en tu terminal y reinicia el servidor.';
      statusCode = 401;
    } else if (error.message.includes('403')) {
      errorMessage = 'Sin permisos para acceder al agente. Verifica tu rol en Azure.';
      statusCode = 403;
    } else if (error.message.includes('404')) {
      errorMessage = 'Agente no encontrado. Verifica el nombre del agente en Azure AI Foundry.';
      statusCode = 404;
    }
    
    res.status(statusCode).json({ 
      error: errorMessage,
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log('🚀 Servidor backend iniciado');
  console.log(`📡 Escuchando en http://localhost:${PORT}`);
  console.log(`🔗 Frontend permitido: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  console.log(`✅ Azure endpoint: ${AZURE_PROJECT_ENDPOINT}`);
  console.log(`\n🔐 Autenticación: Azure DefaultAzureCredential`);
  console.log(`📋 Si hay errores de autenticación, ejecuta: az login\n`);
});
