import { config } from 'dotenv';

config();

const ENDPOINT = process.env.AZURE_PROJECT_ENDPOINT;
const API_KEY = process.env.AZURE_API_KEY;
const API_VERSION = '2025-05-01';

console.log('🔍 TEST DE CONEXIÓN A AZURE AI FOUNDRY\n');
console.log('================================================');
console.log('📌 Endpoint:', ENDPOINT);
console.log('🔑 API Key:', API_KEY ? `${API_KEY.substring(0, 15)}...` : '❌ NO CONFIGURADA');
console.log('🌍 Región: southcentralus');
console.log('================================================\n');

async function test() {
  if (!ENDPOINT || !API_KEY) {
    console.error('❌ Faltan variables de entorno');
    return;
  }

  try {
    const url = `${ENDPOINT}/threads?api-version=${API_VERSION}`;
    console.log('🔗 URL:', url, '\n');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': API_KEY
      },
      body: JSON.stringify({})
    });

    console.log('📊 Status:', response.status, response.statusText);
    
    const text = await response.text();
    console.log('📄 Respuesta:', text, '\n');

    if (response.ok) {
      console.log('✅ ¡CONEXIÓN EXITOSA!');
    } else {
      console.log('❌ ERROR');
      if (response.status === 403) {
        console.log('\n💡 El error 403 puede significar:');
        console.log('   • API Key incorrecta');
        console.log('   • El proyecto no existe o el nombre es incorrecto');
        console.log('   • La API Key no tiene permisos en este proyecto');
        console.log('\n🔧 Verifica en Azure Portal:');
        console.log('   1. Ve a tu proyecto en ai.azure.com');
        console.log('   2. Click en "Overview" o "Settings"');
        console.log('   3. Busca "Keys and Endpoints"');
        console.log('   4. Copia el endpoint EXACTO que aparece ahí');
      }
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

test();
