# Solución Alternativa: Usar el SDK Oficial de Python

## Problema
La API REST de Azure AI Foundry Agents requiere configuración compleja y la versión correcta de API no está clara en la documentación.

## Solución Recomendada por Microsoft
Usar el SDK oficial `azure-ai-projects` que maneja toda la complejidad internamente.

## Implementación

### Opción 1: Backend en Python (Recomendado)

Crear un servidor Python simple que exponga endpoints REST:

**Archivo: `server/agent_server.py`**
```python
from flask import Flask, request, jsonify
from flask_cors import CORS
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient

app = Flask(__name__)
CORS(app)

endpoint = "https://recurso-codaini.services.ai.azure.com/api/projects/prueba-foundry-codaini"
credential = DefaultAzureCredential()

@app.route('/api/agent/message', methods=['POST'])
def send_message():
    data = request.json
    agent_name = data.get('agentId') or ('agente-ventas-multicall' if data.get('role') == 'ventas' else 'agente-soporte-multicall')
    message = data.get('message')
    
    try:
        with AIProjectClient(endpoint=endpoint, credential=credential, allow_preview=True) as project_client:
            openai_client = project_client.get_openai_client(agent_name=agent_name)
            conversation = openai_client.conversations.create()
            response = openai_client.responses.create(
                conversation=conversation.id,
                input=[{"role": "user", "content": message}],
            )
            
            return jsonify({
                'reply': response.output_text,
                'threadId': conversation.id
            })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=3001)
```

**Instalar dependencias:**
```bash
pip install flask flask-cors azure-ai-projects azure-identity
```

**Ejecutar:**
```bash
python server/agent_server.py
```

### Opción 2: Usar Azure Functions

Crear una Azure Function que actúe como intermediario y exponer como HTTPS endpoint.

### Opción 3: Usar el CLI de Azure

Para pruebas rápidas, puedes usar:
```bash
azd ai agent invoke --agent agente-ventas-multicall --message "Hola"
```

## ¿Por qué no funciona con Node.js/JavaScript?

El SDK de JavaScript para Azure AI Foundry Agents aún no está disponible o documentado públicamente. Microsoft recomienda usar:
- Python SDK (`azure-ai-projects`)
- Azure CLI (`azd ai agent`)
- Portal web interactivo

La API REST directa requiere conocimiento de:
- La versión exacta de API (que cambia frecuentemente)
- El formato exacto del payload (que no está bien documentado)
- Los scopes y permisos correctos

## Decisión

**Recomendamos cambiar el backend a Python** ya que:
1. Es la solución oficial y soportada por Microsoft
2. Tiene documentación clara
3. Funciona inmediatamente sin configuración compleja
4. Se actualizará automáticamente con nuevas features

¿Te ayudo a implementar el backend en Python?
