// Script de prueba para el backend Python
async function testBackend() {
  console.log('🧪 Probando backend Python con Azure AI Foundry\n');
  
  try {
    // Test 1: Health check
    console.log('1️⃣ Verificando salud del servidor...');
    const healthRes = await fetch('http://localhost:3001/health');
    const health = await healthRes.json();
    console.log('✅ Servidor respondiendo:', health);
    console.log('');
    
    // Test 2: Enviar mensaje al agente de ventas
    console.log('2️⃣ Enviando mensaje de prueba al agente de ventas...');
    const messageRes = await fetch('http://localhost:3001/api/agent/message', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role: 'ventas',
        message: 'Hola, quisiera información sobre los planes de internet'
      })
    });
    
    if (!messageRes.ok) {
      const error = await messageRes.json();
      console.error('❌ Error:', error);
      return;
    }
    
    const result = await messageRes.json();
    console.log('✅ Respuesta recibida:');
    console.log('─'.repeat(60));
    console.log(result.reply);
    console.log('─'.repeat(60));
    console.log('\n🆔 Thread ID:', result.threadId);
    console.log('\n✅ ¡TODO FUNCIONA CORRECTAMENTE!');
    console.log('Ahora puedes ejecutar: npm run dev:all');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n💡 Asegúrate de que el servidor Python esté corriendo:');
    console.log('   python server/agent_server.py');
  }
}

testBackend();
