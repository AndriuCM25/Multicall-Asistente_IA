# Frontend - MultiCall Web Application

Aplicación React con TypeScript para interactuar con los agentes de IA de MultiCall.

## 🚀 Inicio rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env` con las siguientes variables:

```env
VITE_BACKEND_URL=http://localhost:3001
VITE_AZURE_VENTAS_AGENT_ID=agente-ventas-multicall
VITE_AZURE_SOPORTE_AGENT_ID=agente-soporte-multicall
VITE_AZURE_SPEECH_KEY=tu-speech-key
VITE_AZURE_SPEECH_REGION=southcentralus
VITE_AI_ENABLED=true
VITE_AI_VOICE_ENABLED=true
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

## 🏗️ Build para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`.

## 📂 Estructura

```
frontend/
├── src/
│   ├── components/      # Componentes React
│   │   ├── about/
│   │   ├── campaigns/
│   │   ├── careers/
│   │   ├── chatbot/     # Agentes de IA
│   │   ├── common/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── promotions/
│   │   └── services/
│   ├── config/          # Configuración
│   │   └── azure.ts
│   ├── data/           # Datos estáticos
│   ├── hooks/          # Custom hooks
│   ├── services/       # Servicios de API
│   ├── styles/         # Estilos globales
│   └── types/          # TypeScript types
├── public/             # Archivos estáticos
└── index.html
```

## 🎨 Stack tecnológico

- **React 19** - Framework de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **Tailwind CSS** - Framework de estilos
- **Lucide React** - Iconos

## 🤖 Agentes

### Claudia (Ventas)
Asistente virtual para información de planes y ventas.

### Leo (Soporte)
Asistente virtual para soporte técnico.

## 📝 Scripts disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Compila para producción
- `npm run preview` - Preview del build de producción
