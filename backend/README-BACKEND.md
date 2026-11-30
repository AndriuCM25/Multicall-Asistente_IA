# Configuración del Backend para Azure AI Foundry

Este proyecto incluye un servidor backend en Node.js/Express que actúa como intermediario seguro entre el frontend y Azure AI Foundry.

## ¿Por qué necesitas un backend?

Azure AI Foundry **requiere autenticación** con API Key, la cual **NO debe exponerse** en el código del navegador por seguridad. El backend maneja estas credenciales de forma segura.

## Configuración

### 1. Obtén tu API Key de Azure

1. Ve al portal de Azure: https://portal.azure.com
2. Busca tu recurso de **AI Services** o **AI Foundry**
3. En el menú lateral, busca **"Keys and Endpoint"** o **"Claves y punto de conexión"**
4. Copia una de las API Keys (Key 1 o Key 2)

### 2. Configura las variables de entorno

Edita el archivo `.env` en la raíz del proyecto y reemplaza `TU_API_KEY_AQUI` con tu API Key real:

```env
AZURE_API_KEY=tu-api-key-real-aquí
```

**IMPORTANTE:** Nunca subas el archivo `.env` a GitHub o repositorios públicos.

### 3. Instala las dependencias

```bash
npm install
```

### 4. Inicia ambos servidores

Tienes 3 opciones:

**Opción A: Iniciar ambos servidores a la vez (Recomendado)**
```bash
npm run dev:all
```

**Opción B: Iniciar servidores por separado**

Terminal 1 (Backend):
```bash
npm run dev:server
```

Terminal 2 (Frontend):
```bash
npm run dev
```

## Verificación

Una vez iniciado el backend, deberías ver:

```
🚀 Servidor backend iniciado
📡 Escuchando en http://localhost:3001
🔗 Frontend permitido: http://localhost:5173
✅ Azure endpoint: https://recurso-codaini.services.ai.azure.com/api/projects/prueba-foundry-codaini
```

Puedes verificar que funciona visitando: http://localhost:3001/health

## Arquitectura

```
Usuario → Frontend (React/Vite) → Backend (Node/Express) → Azure AI Foundry
                                   [Maneja API Key segura]
```

El backend expone endpoints REST que el frontend consume:
- `POST /api/agent/message` - Envía mensaje al agente y obtiene respuesta
- `GET /health` - Health check del servidor

## Troubleshooting

### Error 401 en el backend
- Verifica que la `AZURE_API_KEY` sea correcta
- Asegúrate de que el endpoint de Azure sea correcto

### Error "Cannot connect to backend"
- Verifica que el backend esté corriendo en `http://localhost:3001`
- Revisa la consola del backend para ver errores

### CORS errors
- El backend está configurado para aceptar peticiones de `http://localhost:5173`
- Si cambias el puerto del frontend, actualiza `FRONTEND_URL` en `.env`
