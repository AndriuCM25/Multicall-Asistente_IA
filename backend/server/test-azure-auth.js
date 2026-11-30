import { AzureAgentClient } from './azure-agent-client.js';
import { config } from 'dotenv';

config();

const endpoint = process.env.AZURE_PROJECT_ENDPOINT;
const agentName = 'agente-ventas-multicall';

console.log('🧪 TEST DE CONEXIÓN CON AZURE IDENTITY\n');
console.log('================================================');
console.log('📌 Endpoint:', endpoint);
console.log('🤖 Agente:', agentName);
console.log('================================================\n');

async function test() {
  if (!endpoint) {
    console.error('❌ Falta AZURE_PROJECT_ENDPOINT en .env');
    return;
  }

  try {
    console.log('🔐 Autenticando con DefaultAzureCredential...');
    const client = new AzureAgentClient(endpoint);
    
    console.log('💬 Enviando mensaje de prueba al agente...\n');
    const result = await client.queryAgent(agentName, 'Hola, ¿me puedes ayudar?');
    
    console.log('\n✅ ¡CONEXIÓN EXITOSA!');
    console.log('\n📨 Respuesta del agente:');
    console.log('─'.repeat(60));
    console.log(result.reply);
    console.log('─'.repeat(60));
    console.log('\n🆔 Conversation ID:', result.threadId);
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.log('\n💡 Posibles soluciones:');
    console.log('   • Verifica que hayas ejecutado "az login"');
    console.log('   • Verifica que el nombre del agente sea correcto');
    console.log('   • Verifica que tengas permisos en el proyecto de Azure');
  }
}

test();
