/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AZURE_PROJECT_ENDPOINT?: string;
  readonly VITE_AZURE_VENTAS_AGENT_ID?: string;
  readonly VITE_AZURE_SOPORTE_AGENT_ID?: string;
  readonly VITE_AZURE_SPEECH_REGION?: string;
  readonly VITE_AI_ENABLED?: string;
  readonly VITE_AI_VOICE_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
