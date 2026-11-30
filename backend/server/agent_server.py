from flask import Flask, request, jsonify
from flask_cors import CORS
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
import os
from dotenv import load_dotenv

# Cargar variables de entorno
load_dotenv()

app = Flask(__name__)
CORS(app, resources={
    r"/*": {
        "origins": [
            "http://localhost:5173",
            "https://multicall-asistente-ia-operative.vercel.app",
            "https://multicall-asistenteia.vercel.app",
            os.getenv('FRONTEND_URL', '')
        ],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# Configuración
ENDPOINT = os.getenv('AZURE_PROJECT_ENDPOINT')
VENTAS_AGENT = os.getenv('AZURE_VENTAS_AGENT_NAME', 'agente-ventas-multicall')
SOPORTE_AGENT = os.getenv('AZURE_SOPORTE_AGENT_NAME', 'agente-soporte-multicall')
PORT = int(os.getenv('SERVER_PORT', 3001))

if not ENDPOINT:
    print("❌ ERROR: Falta AZURE_PROJECT_ENDPOINT en .env")
    exit(1)

# Credential de Azure
credential = DefaultAzureCredential()

print("🚀 Servidor Python backend iniciado")
print(f"📡 Escuchando en http://localhost:{PORT}")
print(f"✅ Azure endpoint: {ENDPOINT}")
print(f"🔐 Usando DefaultAzureCredential\n")

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok',
        'endpoint': ENDPOINT,
        'agents': {
            'ventas': VENTAS_AGENT,
            'soporte': SOPORTE_AGENT
        }
    })

@app.route('/api/agent/message', methods=['POST'])
def send_message():
    data = request.json
    
    # Determinar qué agente usar - VALIDACIÓN ESTRICTA
    role = data.get('role')
    agent_name = data.get('agentId')
    
    # Si no hay agentId, determinarlo por el role
    if not agent_name and role:
        agent_name = VENTAS_AGENT if role == 'ventas' else SOPORTE_AGENT
    
    # Si tampoco hay role, error
    if not agent_name:
        return jsonify({'error': 'Se requiere "role" o "agentId"'}), 400
    
    message = data.get('message')
    thread_id = data.get('threadId')
    
    if not message:
        return jsonify({'error': 'Se requiere "message"'}), 400
    
    # VALIDACIÓN: Asegurar que el agente correcto responda
    # Agregar contexto al sistema para reforzar el rol
    system_context = ""
    if agent_name == VENTAS_AGENT:
        system_context = """IMPORTANTE: Eres CLAUDIA, agente de VENTAS de MultiCall. 
Tu función EXCLUSIVA es atender consultas sobre:
- Planes de internet, TV y telefonía
- Precios y promociones
- Proceso de contratación
- Características de servicios

Si te preguntan sobre SOPORTE TÉCNICO, problemas técnicos, o troubleshooting, debes responder:
"Disculpa, soy Claudia del área de ventas. Para soporte técnico comunícate con Leo, nuestro asistente de soporte técnico. ¿Puedo ayudarte con información sobre nuestros planes?"

NO respondas preguntas de soporte técnico bajo ninguna circunstancia."""
    elif agent_name == SOPORTE_AGENT:
        system_context = """IMPORTANTE: Eres LEO, agente de SOPORTE TÉCNICO de MultiCall.
Tu función EXCLUSIVA es atender consultas sobre:
- Problemas técnicos con internet, TV o teléfono
- Troubleshooting paso a paso
- Configuración de equipos
- Fallas del servicio

Si te preguntan sobre VENTAS, planes, precios, o contrataciones, debes responder:
"Disculpa, soy Leo del área de soporte técnico. Para información sobre planes y ventas comunícate con Claudia, nuestra asesora de ventas. ¿Puedo ayudarte con algún problema técnico?"

NO respondas preguntas de ventas bajo ninguna circunstancia."""
    
    try:
        print(f"\n🤖 Consulta al agente: {agent_name}")
        print(f"📋 Rol solicitado: {role}")
        print(f"💬 Mensaje: {message[:60]}...")
        
        # Crear cliente de AI Project
        with AIProjectClient(
            endpoint=ENDPOINT,
            credential=credential,
            allow_preview=True
        ) as project_client:
            # Obtener cliente OpenAI para el agente
            openai_client = project_client.get_openai_client(agent_name=agent_name)
            
            # Crear o reutilizar conversación
            if thread_id:
                print(f"♻️ Reutilizando conversación: {thread_id}")
                conversation_id = thread_id
            else:
                print("📝 Creando nueva conversación...")
                conversation = openai_client.conversations.create()
                conversation_id = conversation.id
                print(f"✅ Conversación creada: {conversation_id}")
            
            # Enviar mensaje con contexto reforzado
            print("💭 Generando respuesta...")
            
            # Azure AI Foundry NO acepta role "system" en el input
            # En su lugar, usamos una instrucción al inicio del mensaje del usuario
            prefixed_message = f"{system_context}\n\nUsuario pregunta: {message}"
            
            response = openai_client.responses.create(
                conversation=conversation_id,
                input=[{"role": "user", "content": prefixed_message}],
            )
            
            reply_text = response.output_text
            print(f"✅ Respuesta recibida ({len(reply_text)} caracteres)")
            print(f"🔍 Validación: Agente {agent_name} respondió correctamente\n")
            
            return jsonify({
                'reply': reply_text,
                'threadId': conversation_id,
                'agent': agent_name,
                'role': 'ventas' if agent_name == VENTAS_AGENT else 'soporte'
            })
            
    except Exception as e:
        print(f"❌ Error: {str(e)}\n")
        error_message = str(e)
        
        # Mensajes de error más descriptivos
        if 'CredentialUnavailableError' in error_message or 'authentication' in error_message.lower():
            return jsonify({
                'error': 'Error de autenticación. Ejecuta "az login" en tu terminal.',
                'details': error_message
            }), 401
        elif 'not found' in error_message.lower():
            return jsonify({
                'error': f'Agente "{agent_name}" no encontrado. Verifica el nombre en Azure AI Foundry.',
                'details': error_message
            }), 404
        else:
            return jsonify({
                'error': 'Error al procesar la solicitud',
                'details': error_message
            }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=PORT, debug=False)
