import * as SpeechSDK from 'microsoft-cognitiveservices-speech-sdk';
import { azureEnv, getAzureConfigState } from '../../config/azure';

export interface SpeechAvailability {
  available: boolean;
  reason?: string;
}

/**
 * Verifica si Azure AI Speech está habilitado y con región configurada.
 * No simula reconocimiento ni síntesis usando APIs genéricas si Azure Speech no está listo.
 */
export function getAzureSpeechAvailability(authToken?: string): SpeechAvailability {
  const state = getAzureConfigState();

  if (!state.voiceEnabled) {
    return {
      available: false,
      reason: 'Las funciones de voz están desactivadas mediante VITE_AI_VOICE_ENABLED=false.',
    };
  }

  if (!state.isSpeechRegionConfigured) {
    return {
      available: false,
      reason:
        'Falta configurar VITE_SPEECH_REGION en el archivo .env para habilitar Azure AI Speech.',
    };
  }

  // Permitir usar key directamente o token
  if (!authToken && !azureEnv.speechKey) {
    return {
      available: false,
      reason:
        'Azure AI Speech requiere VITE_SPEECH_KEY o un token de autorización temporal.',
    };
  }

  return { available: true };
}

/**
 * Solicita explícitamente acceso al micrófono del navegador antes de capturar voz.
 */
export async function requestMicrophonePermission(): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Este navegador no soporta captura de micrófono mediante MediaDevices.');
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach((track) => track.stop());
}

/**
 * Convierte voz a texto usando el SDK oficial de Azure AI Speech con token temporal.
 */
export async function recognizeSpeechOnce(authToken?: string): Promise<string> {
  if (!azureEnv.speechKey && !authToken) {
    throw new Error('Azure AI Speech no está configurado. Falta VITE_SPEECH_KEY.');
  }

  await requestMicrophonePermission();

  const speechConfig = authToken
    ? SpeechSDK.SpeechConfig.fromAuthorizationToken(authToken, azureEnv.speechRegion)
    : SpeechSDK.SpeechConfig.fromSubscription(azureEnv.speechKey, azureEnv.speechRegion);

  speechConfig.speechRecognitionLanguage = 'es-PE';

  const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
  const recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);

  return new Promise<string>((resolve, reject) => {
    recognizer.recognizeOnceAsync(
      (result) => {
        recognizer.close();
        if (result.reason === SpeechSDK.ResultReason.RecognizedSpeech && result.text) {
          resolve(result.text.trim());
        } else {
          reject(new Error('No se reconoció voz clara. Intenta hablar nuevamente.'));
        }
      },
      (err) => {
        recognizer.close();
        reject(new Error(`Error de Azure AI Speech: ${err}`));
      }
    );
  });
}

let activeSynthesizer: SpeechSDK.SpeechSynthesizer | null = null;

/**
 * Convierte la respuesta del agente a audio mediante Azure AI Speech SDK.
 */
export async function synthesizeSpeechText(
  text: string,
  authToken?: string,
  onComplete?: () => void
): Promise<void> {
  // Si no hay token, intentar usar la key directamente (modo de desarrollo)
  if (!authToken && !azureEnv.speechKey) {
    throw new Error('Azure AI Speech no está configurado. Falta VITE_SPEECH_KEY.');
  }

  stopSpeechSynthesis();

  const speechConfig = authToken
    ? SpeechSDK.SpeechConfig.fromAuthorizationToken(authToken, azureEnv.speechRegion)
    : SpeechSDK.SpeechConfig.fromSubscription(azureEnv.speechKey, azureEnv.speechRegion);

  speechConfig.speechSynthesisLanguage = 'es-PE';
  speechConfig.speechSynthesisVoiceName = azureEnv.avatarVoice || 'es-PE-CamilaNeural';

  const audioConfig = SpeechSDK.AudioConfig.fromDefaultSpeakerOutput();
  const synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig, audioConfig);
  activeSynthesizer = synthesizer;

  return new Promise<void>((resolve, reject) => {
    synthesizer.speakTextAsync(
      text,
      (result) => {
        synthesizer.close();
        if (activeSynthesizer === synthesizer) activeSynthesizer = null;
        onComplete?.();
        if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
          resolve();
        } else {
          reject(new Error('No se pudo completar la reproducción de audio con Azure Speech.'));
        }
      },
      (err) => {
        synthesizer.close();
        if (activeSynthesizer === synthesizer) activeSynthesizer = null;
        onComplete?.();
        reject(new Error(`Error de síntesis de voz: ${err}`));
      }
    );
  });
}

export function stopSpeechSynthesis(): void {
  if (activeSynthesizer) {
    try {
      activeSynthesizer.close();
    } catch {
      // Ignorar si ya fue cerrado
    }
    activeSynthesizer = null;
  }
}
