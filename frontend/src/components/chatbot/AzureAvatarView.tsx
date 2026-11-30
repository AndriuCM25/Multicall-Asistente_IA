import { useEffect, useRef, useState } from 'react';
import * as SpeechSDK from 'microsoft-cognitiveservices-speech-sdk';
import { azureEnv } from '../../config/azure';
import type { AssistantRole } from '../../types';
import { Volume2, VolumeX, User, Bot, Sparkles } from 'lucide-react';

interface AzureAvatarViewProps {
  role: AssistantRole;
  isActive: boolean;
  textToSpeak?: string; // Texto que el avatar debe hablar
  onSpeakComplete?: () => void;
}

export function AzureAvatarView({
  role,
  isActive,
  textToSpeak,
  onSpeakComplete,
}: AzureAvatarViewProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const lastSpokenTextRef = useRef<string>('');

  // Configuración del avatar según el rol
  const avatarConfig = {
    ventas: {
      voice: 'es-PE-CamilaNeural',
      backgroundColor: '#DA291C20',
      gradientFrom: '#DA291C',
      gradientTo: '#b31b10',
      name: 'Claudia',
      title: 'Asesora de Ventas',
      description: 'Especialista en planes de internet, TV y telefonía',
    },
    soporte: {
      voice: 'es-PE-AlexNeural',
      backgroundColor: '#0ea5e920',
      gradientFrom: '#0ea5e9',
      gradientTo: '#0c4a6e',
      name: 'Leo',
      title: 'Soporte Técnico',
      description: 'Especialista en soporte técnico y troubleshooting',
    },
  };

  const config = avatarConfig[role];

  // Hablar cuando llega nuevo texto
  useEffect(() => {
    if (textToSpeak && textToSpeak !== lastSpokenTextRef.current) {
      lastSpokenTextRef.current = textToSpeak;
      console.log('[Avatar] Nuevo texto recibido:', textToSpeak.substring(0, 50));
      void speakText(textToSpeak);
    }
  }, [textToSpeak]);

  const speakText = async (text: string) => {
    setIsSpeaking(true);
    console.log(`[Avatar] 🔊 Hablando con Azure Speech: "${text.substring(0, 50)}..."`);

    try {
      const speechConfig = SpeechSDK.SpeechConfig.fromSubscription(
        azureEnv.speechKey,
        azureEnv.speechRegion
      );
      speechConfig.speechSynthesisVoiceName = config.voice;

      const audioConfig = SpeechSDK.AudioConfig.fromDefaultSpeakerOutput();
      const synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig, audioConfig);

      await new Promise<void>((resolve, reject) => {
        synthesizer.speakTextAsync(
          text,
          (result) => {
            synthesizer.close();
            if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
              console.log('[Avatar] ✅ Audio completado exitosamente');
              resolve();
            } else {
              console.error('[Avatar] ❌ Error en síntesis:', result.reason);
              reject(new Error('Error en síntesis de voz'));
            }
          },
          (err) => {
            synthesizer.close();
            console.error('[Avatar] ❌ Error en speakTextAsync:', err);
            reject(err);
          }
        );
      });

      console.log('[Avatar] ✅ Terminó de hablar');
      setIsSpeaking(false);
      onSpeakComplete?.();
    } catch (err) {
      console.error('[Avatar] ❌ Error al hablar:', err);
      setIsSpeaking(false);
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Avatar animado con imagen estática */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center ${
          role === 'ventas'
            ? 'bg-gradient-to-br from-rose-900 via-red-900 to-slate-900'
            : 'bg-gradient-to-br from-sky-900 via-blue-900 to-slate-900'
        }`}
      >
        {/* Avatar con imagen realista */}
        <div className="relative mb-8">
          {isSpeaking && (
            <>
              <div className="absolute inset-0 -m-8 animate-pulse rounded-full bg-gradient-to-br from-amber-400/30 to-orange-400/30 blur-2xl" />
              <div className="absolute -right-4 -top-4 animate-bounce">
                <Sparkles className="h-10 w-10 text-amber-400" />
              </div>
            </>
          )}

          {/* Contenedor del avatar con borde y efectos */}
          <div
            className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-8 border-white shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${config.gradientFrom} 0%, ${config.gradientTo} 100%)`,
            }}
          >
            {/* Imagen de fondo o ícono */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/10 to-transparent">
              {role === 'ventas' ? (
                <User className="h-32 w-32 text-white opacity-90" />
              ) : (
                <Bot className="h-32 w-32 text-white opacity-90" />
              )}
            </div>

            {/* Overlay con nombre */}
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 to-transparent pb-4">
              <span className="font-display text-2xl font-bold text-white drop-shadow-lg">
                {config.name}
              </span>
            </div>

            {/* Boca animada cuando habla */}
            {isSpeaking && (
              <div className="absolute bottom-14 left-1/2 h-4 w-12 -translate-x-1/2 animate-pulse rounded-full bg-white/90 shadow-lg" />
            )}

            {/* Indicador de actividad */}
            {isSpeaking && (
              <span className="absolute -bottom-4 -right-4">
                <span className="relative flex h-10 w-10">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-10 w-10 rounded-full border-4 border-white bg-emerald-500"></span>
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Información del agente */}
        <div className="text-center">
          <p className="text-sm font-semibold text-white/80">
            {config.title}
          </p>
          <p className="mt-4 max-w-xs text-xs text-white/60">
            {config.description}
          </p>

          {/* Estado de voz */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-black/30 px-6 py-3 backdrop-blur">
            {isSpeaking ? (
              <>
                <span className="flex items-center gap-1">
                  <span className="h-3 w-1 animate-pulse rounded-full bg-blue-400 [animation-delay:0ms]" />
                  <span className="h-4 w-1 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
                  <span className="h-5 w-1 animate-pulse rounded-full bg-blue-400 [animation-delay:300ms]" />
                  <span className="h-4 w-1 animate-pulse rounded-full bg-blue-400 [animation-delay:450ms]" />
                  <span className="h-3 w-1 animate-pulse rounded-full bg-blue-400 [animation-delay:600ms]" />
                </span>
                <span className="text-sm font-semibold text-blue-300">Hablando...</span>
              </>
            ) : (
              <>
                <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-sm font-medium text-white/90">En línea</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Información del avatar en la parte inferior */}
      <div className="absolute bottom-0 left-0 right-0 bg-slate-800/50 p-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-white">
              {config.name} - {config.title}
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Voz: {config.voice.replace('Neural', '')}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isSpeaking ? (
              <Volume2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-500" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
