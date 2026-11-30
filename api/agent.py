from flask import Flask, request, jsonify
from flask_cors import CORS
from azure.identity import DefaultAzureCredential, ClientSecretCredential
from azure.ai.projects import AIProjectClient
import os

app = Flask(__name__)
CORS(app)

# Configuración desde variables de entorno de Vercel
ENDPOINT = os.getenv('AZURE_PROJECT_ENDPOINT')
VENTAS_AGENT = os.getenv('AZURE_VENTAS_AGENT_NAME', 'agente-ventas-multicall')
SOPORTE_AGENT = os.getenv('AZURE_SOPORTE_AGENT_NAME', 'agente-soporte-multicall')

# Credential de Azure - Service Principal para Vercel
AZURE_CLIENT_ID = os.getenv('AZURE_CLIENT_ID')
AZURE_CLIENT_SECRET = os.getenv('AZURE_CLIENT_SECRET')
AZURE_TENANT_ID = os.getenv('AZURE_TENANT_ID')

if AZURE_CLIENT_ID and AZURE_CLIENT_SECRET and AZURE_TENANT_ID:
    # Vercel: usar Service Principal
    credential = ClientSecretCredential(
        tenant_id=AZURE_TENANT_ID,
        client_id=AZURE_CLIENT_ID,
        client_secret=AZURE_CLIENT_SECRET
    )
else:
    # Local: usar DefaultAzureCredential (az login)
    credential = DefaultAzureCredential()

@app.route('/api/health', methods=['GET'])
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
    
    # Determinar qué agente usar
    role = data.get('role')
    agent_name = data.get('agentId')
    
    if not agent_name and role:
        agent_name = VENTAS_AGENT if role == 'ventas' else SOPORTE_AGENT
    
    if not agent_name:
        return jsonify({'error': 'Se requiere "role" o "agentId"'}), 400
    
    message = data.get('message')
    thread_id = data.get('threadId')
    
    if not message:
        return jsonify({'error': 'Se requiere "message"'}), 400
    
    # Contexto del sistema según el rol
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
                conversation_id = thread_id
            else:
                conversation = openai_client.conversations.create()
                conversation_id = conversation.id
            
            # Enviar mensaje con contexto reforzado
            prefixed_message = f"{system_context}\n\nUsuario pregunta: {message}"
            
            response = openai_client.responses.create(
                conversation=conversation_id,
                input=[{"role": "user", "content": prefixed_message}],
            )
            
            reply_text = response.output_text
            
            return jsonify({
                'reply': reply_text,
                'threadId': conversation_id,
                'agent': agent_name,
                'role': 'ventas' if agent_name == VENTAS_AGENT else 'soporte'
            })
            
    except Exception as e:
        error_message = str(e)
        
        if 'CredentialUnavailableError' in error_message or 'authentication' in error_message.lower():
            return jsonify({
                'error': 'Error de autenticación con Azure.',
                'details': error_message
            }), 401
        elif 'not found' in error_message.lower():
            return jsonify({
                'error': f'Agente "{agent_name}" no encontrado.',
                'details': error_message
            }), 404
        else:
            return jsonify({
                'error': 'Error al procesar la solicitud',
                'details': error_message
            }), 500

# Handler para Vercel
def handler(request):
    with app.app_context():
        return app.full_dispatch_request()
