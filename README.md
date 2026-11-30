# MultiCall - Contact Center & Customer Service Platform

Sistema completo de contact center con agentes de IA integrados usando Azure AI Foundry.

## 📋 Descripción

MultiCall es una plataforma web que conecta clientes con servicios de telecomunicaciones mediante agentes de IA inteligentes:

- **Claudia** - Agente de ventas para planes de internet, TV y telefonía
- **Leo** - Agente de soporte técnico para resolver problemas

## 🏗️ Arquitectura

```
multicall/
├── backend/              # Servidor Python + Azure AI Foundry
│   ├── server/
│   │   └── agent_server.py
│   ├── requirements.txt
│   ├── .env
│   └── README.md
├── frontend/             # Aplicación React + TypeScript
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── .env
│   └── README.md
└── README.md            # Este archivo
```

## 🚀 Inicio rápido

### Prerrequisitos

- **Python 3.13+**
- **Node.js 18+**
- **Azure CLI** (para autenticación)
- **Cuenta de Azure** con acceso a Azure AI Foundry

### 1. Autenticarse con Azure

```bash
az login
```

### 2. Backend (Python)

```bash
cd backend
pip install -r requirements.txt
python server/agent_server.py
```

El backend estará en `http://localhost:3001`

### 3. Frontend (React)

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

El frontend estará en `http://localhost:5173`

## 📄 Configuración

### Backend (.env en /backend)

```env
AZURE_PROJECT_ENDPOINT=https://recurso-codaini.services.ai.azure.com/api/projects/prueba-foundry-codaini
AZURE_VENTAS_AGENT_NAME=agente-ventas-multicall
AZURE_SOPORTE_AGENT_NAME=agente-soporte-multicall
SERVER_PORT=3001
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env en /frontend)

```env
VITE_BACKEND_URL=http://localhost:3001
VITE_AZURE_VENTAS_AGENT_ID=agente-ventas-multicall
VITE_AZURE_SOPORTE_AGENT_ID=agente-soporte-multicall
VITE_AI_ENABLED=true
```

## 🧪 Testing

### Verificar backend

```bash
cd backend
node test-python-backend.js
```

### Verificar frontend

```bash
cd frontend
npm run dev
```

Abre `http://localhost:5173` y prueba los agentes.

## 📦 Tecnologías

### Backend
- **Python 3.13**
- **Flask** - Framework web
- **Azure AI Projects** - SDK oficial de Azure
- **Azure Identity** - Autenticación

### Frontend
- **React 19** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **Tailwind CSS** - Estilos

## 🤖 Agentes de IA

### Claudia (Ventas)
- Asesora sobre planes de internet, TV y telefonía
- Recomienda planes según necesidades
- Ayuda en el proceso de contratación

### Leo (Soporte)
- Resuelve problemas técnicos
- Guía paso a paso en troubleshooting
- Escala casos cuando es necesario

## 🔐 Seguridad

- ✅ Las credenciales se manejan mediante Azure Identity
- ✅ Los archivos `.env` están en `.gitignore`
- ✅ El backend valida todas las peticiones
- ⚠️ Usar HTTPS en producción
- ⚠️ Implementar rate limiting para producción

## 📚 Documentación adicional

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [Configuración de Azure](./backend/INSTRUCCIONES-AZURE-LOGIN.md)

## 🐛 Troubleshooting

### Error: "No module named 'httpx'"
```bash
pip install httpx
```

### Error: "fetch failed"
Verifica que el backend esté corriendo en el puerto 3001.

### Error 401: Unauthorized
Tu sesión de Azure expiró:
```bash
az login
```

## 📝 Licencia

Este proyecto es de uso interno de MultiCall LEDS S.A.C.

## 👥 Equipo

- Desarrollado por SENATI - Azure for Students
- Integración con Azure AI Foundry
