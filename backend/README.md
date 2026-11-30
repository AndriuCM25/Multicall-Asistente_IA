# Backend - Azure AI Foundry Agent Service

Servidor Python que maneja la comunicación con Azure AI Foundry usando el SDK oficial.

## 🚀 Inicio rápido

### 1. Instalar dependencias

```bash
pip install -r requirements.txt
```

### 2. Configurar variables de entorno

Copia el archivo `.env` y completa las variables necesarias:

```env
AZURE_PROJECT_ENDPOINT=https://recurso-codaini.services.ai.azure.com/api/projects/prueba-foundry-codaini
AZURE_VENTAS_AGENT_NAME=agente-ventas-multicall
AZURE_SOPORTE_AGENT_NAME=agente-soporte-multicall
SERVER_PORT=3001
FRONTEND_URL=http://localhost:5173
```

### 3. Autenticarse con Azure

```bash
az login
```

### 4. Ejecutar el servidor

```bash
python server/agent_server.py
```

El servidor estará disponible en: `http://localhost:3001`

## 📡 Endpoints

### `GET /health`
Verifica el estado del servidor.

**Respuesta:**
```json
{
  "status": "ok",
  "endpoint": "https://...",
  "agents": {
    "ventas": "agente-ventas-multicall",
    "soporte": "agente-soporte-multicall"
  }
}
```

### `POST /api/agent/message`
Envía un mensaje a un agente.

**Body:**
```json
{
  "role": "ventas",  // o "soporte"
  "message": "Hola, quisiera información",
  "threadId": "conv_xxx"  // opcional, para continuar conversación
}
```

**Respuesta:**
```json
{
  "reply": "¡Hola! Soy Claudia...",
  "threadId": "conv_xxx"
}
```

## 🧪 Testing

```bash
node test-python-backend.js
```

## 📚 Documentación

- [Azure AI Projects SDK](https://pypi.org/project/azure-ai-projects/)
- [Azure Identity](https://pypi.org/project/azure-identity/)
- [Flask Documentation](https://flask.palletsprojects.com/)
