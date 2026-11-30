import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Headset,
  MessageSquare,
  Mic,
  Send,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getAzureConfigState, isAgentReady } from '../../config/azure';
import { assistantsData } from '../../data/assistantsData';
import { useAzureChat } from '../../hooks/useAzureChat';
import { validateAgentConnection } from '../../services/azureAI/azureAgentService';
import {
  getAzureSpeechAvailability,
  recognizeSpeechOnce,
  stopSpeechSynthesis,
  synthesizeSpeechText,
} from '../../services/speech/speechService';
import type { AssistantRole } from '../../types';
import { AzureAvatarView } from './AzureAvatarView';

export interface ExternalChatTrigger {
  id: number;
  role: AssistantRole;
  draftText?: string;
}

interface FloatingAiChatProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  externalTrigger: ExternalChatTrigger | null;
}

export function FloatingAiChat({
  isOpen,
  onOpenChange,
  externalTrigger,
}: FloatingAiChatProps) {
  const { selectedRole, setSelectedRole, messagesByRole, isSending, sendMessage } =
    useAzureChat();

  const [inputText, setInputText] = useState('');
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<number>(0);

  const configState = getAzureConfigState();
  const speechStatus = getAzureSpeechAvailability();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messagesByRole, selectedRole, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      stopSpeechSynthesis();
      setIsPlayingAudio(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!externalTrigger || externalTrigger.id === lastTriggerRef.current) return;
    lastTriggerRef.current = externalTrigger.id;
    setSelectedRole(externalTrigger.role);
    onOpenChange(true);
    if (externalTrigger.draftText) {
      setInputText(externalTrigger.draftText);
    }
  }, [externalTrigger, onOpenChange, setSelectedRole]);

  const activeDefinition = selectedRole ? assistantsData[selectedRole] : null;
  const activeMessages = selectedRole ? messagesByRole[selectedRole] : [];
  const roleValidation = selectedRole ? validateAgentConnection(selectedRole) : null;
  const roleReady = selectedRole ? isAgentReady(selectedRole) : false;

  // Obtener último mensaje del agente para pasar al avatar 3D
  const lastAgentMessage = activeMessages
    .slice()
    .reverse()
    .find((msg) => msg.sender === 'assistant' && !msg.isError);

  const handleSend = async () => {
    if (!selectedRole || !inputText.trim() || isSending) return;
    const text = inputText.trim();
    setInputText('');
    setVoiceFeedback(null);
    await sendMessage(selectedRole, text);
  };

  const handleMicClick = async () => {
    if (!selectedRole || isRecordingVoice) return;
    setVoiceFeedback(null);
    setIsRecordingVoice(true);

    try {
      const recognized = await recognizeSpeechOnce();
      setInputText(recognized);
      await sendMessage(selectedRole, recognized);
      setInputText('');
    } catch (err) {
      setVoiceFeedback(
        err instanceof Error
          ? err.message
          : 'No fue posible usar el reconocimiento de voz de Azure AI Speech.'
      );
    } finally {
      setIsRecordingVoice(false);
    }
  };

  const handleSpeakMessage = async (text: string) => {
    setVoiceFeedback(null);
    setIsPlayingAudio(true);
    try {
      await synthesizeSpeechText(text, undefined, () => {
        setIsPlayingAudio(false);
      });
    } catch (err) {
      setIsPlayingAudio(false);
      setVoiceFeedback(
        err instanceof Error
          ? err.message
          : 'No es posible reproducir audio sin conexión configurada a Azure AI Speech.'
      );
    }
  };

  const handleStopAudio = () => {
    stopSpeechSynthesis();
    setIsPlayingAudio(false);
  };

  if (!configState.aiEnabled) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asistente de Inteligencia Artificial"
          className="mb-4 flex h-[600px] max-h-[85vh] w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-navy-950/20 sm:w-[900px]"
        >
          {/* Layout: Pantalla dividida */}
          <div className="flex h-full w-full">
            {/* Panel izquierdo: Avatar 3D (solo cuando hay agente seleccionado) */}
            {selectedRole && (
              <div
                className={`flex w-[400px] flex-col border-r border-slate-200 ${
                  selectedRole === 'ventas'
                    ? 'bg-gradient-to-br from-rose-50 to-red-50'
                    : 'bg-gradient-to-br from-sky-50 to-blue-50'
                }`}
              >
                {/* Header del avatar */}
                <div
                  className={`px-4 py-3 text-white ${
                    selectedRole === 'ventas'
                      ? 'bg-gradient-to-r from-[#b31b10] to-[#DA291C]'
                      : 'bg-gradient-to-r from-navy-950 to-sky-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold">
                        {activeDefinition ? activeDefinition.title : 'Avatar Azure AI'}
                      </h3>
                      <p className="text-xs text-white/85">
                        {activeDefinition ? activeDefinition.subtitle : 'Asistente virtual'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Avatar 3D - Ocupa todo el espacio disponible */}
                <div className="flex-1 p-4">
                  <AzureAvatarView
                    role={selectedRole}
                    isActive={isSending || isPlayingAudio}
                    textToSpeak={lastAgentMessage?.text}
                    onSpeakComplete={() => setIsPlayingAudio(false)}
                  />
                </div>
              </div>
            )}

            {/* Panel derecho: Chat */}
            <div className="flex flex-1 flex-col">
              {/* Header del chat */}
              <div
                className={`px-5 py-4 text-white ${
                  selectedRole
                    ? selectedRole === 'ventas'
                      ? 'bg-gradient-to-r from-[#DA291C] to-navy-900'
                      : 'bg-gradient-to-r from-navy-900 to-sky-700'
                    : 'bg-gradient-to-r from-navy-950 via-navy-900 to-sky-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {selectedRole ? (
                      <button
                        type="button"
                        onClick={() => {
                          handleStopAudio();
                          setVoiceFeedback(null);
                          setSelectedRole(null);
                        }}
                        aria-label="Regresar a selección de asistentes"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                        <Sparkles className="h-5 w-5 text-sky-300" />
                      </div>
                    )}

                    <div>
                      <h3 className="font-display text-sm font-bold sm:text-base">
                        {selectedRole ? 'Conversación' : '¿En qué podemos ayudarte?'}
                      </h3>
                      <p className="mt-0.5 text-xs text-white/85">
                        {selectedRole
                          ? 'Chatea con tu asistente virtual'
                          : 'Selecciona el asistente de Azure AI Foundry'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {selectedRole && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isPlayingAudio) {
                            handleStopAudio();
                          }
                          setVoiceOutputEnabled((prev) => !prev);
                        }}
                        title={
                          voiceOutputEnabled
                            ? 'Desactivar salida de voz'
                            : 'Activar salida de voz'
                        }
                        aria-label="Alternar salida de voz"
                        className={`rounded-lg p-1.5 transition ${
                          voiceOutputEnabled
                            ? 'bg-white/20 text-white'
                            : 'text-white/75 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        {voiceOutputEnabled ? (
                          <Volume2 className="h-4 w-4" />
                        ) : (
                          <VolumeX className="h-4 w-4" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenChange(false)}
                      aria-label="Cerrar chat"
                      className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Connection Indicator */}
                {selectedRole && (
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-black/20 px-3 py-1.5 text-[11px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          roleReady ? 'bg-emerald-400' : 'bg-amber-300'
                        }`}
                      />
                      {roleReady ? 'Agente conectado' : 'Azure AI Foundry pendiente'}
                    </span>
                    <span className="text-white/70">Azure AI</span>
                  </div>
                )}
              </div>

              {/* View 1: Assistant Selector */}
              {!selectedRole ? (
                <div className="flex flex-1 flex-col justify-between overflow-y-auto bg-slate-50/70 p-5">
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setSelectedRole('ventas')}
                      className="group w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#DA291C]/50 hover:shadow-md"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DA291C]/10 text-[#DA291C] transition group-hover:bg-[#DA291C] group-hover:text-white">
                          <ShoppingBag className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-bold text-navy-950">
                              {assistantsData.ventas.title}
                            </h4>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                isAgentReady('ventas')
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {isAgentReady('ventas') ? 'Configurado' : 'Pendiente'}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {assistantsData.ventas.description}
                          </p>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedRole('soporte')}
                      className="group w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 transition group-hover:bg-navy-900 group-hover:text-white">
                          <Headset className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-bold text-navy-950">
                              {assistantsData.soporte.title}
                            </h4>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                isAgentReady('soporte')
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {isAgentReady('soporte') ? 'Configurado' : 'Pendiente'}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {assistantsData.soporte.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>

                  {configState.missingVariables.length > 0 && (
                    <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
                      <p className="flex items-center gap-1.5 font-semibold">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                        Configuración de Azure pendiente
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-amber-900">
                        Variables vacías en <code className="font-mono">.env</code>:{' '}
                        {configState.missingVariables.join(', ')}. Este chat no simula respuestas
                        ficticias hasta conectar los agentes reales de Azure AI Foundry.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Configuration Notice if missing */}
                  {roleValidation && !roleValidation.ready && (
                    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-[11px] text-amber-950">
                      <span className="font-semibold">Conexión no lista: </span>
                      {roleValidation.reason}
                    </div>
                  )}

                  {/* Messages */}
                  <div className="chat-scrollbar flex-1 space-y-3.5 overflow-y-auto bg-slate-50/70 p-4">
                    {activeMessages.map((msg) => {
                      const isUser = msg.sender === 'user';
                      const isSystemError = msg.sender === 'system' || msg.isError;

                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                              isUser
                                ? 'rounded-br-md bg-navy-900 text-white'
                                : isSystemError
                                  ? 'rounded-bl-md border border-rose-200 bg-rose-50 text-rose-900'
                                  : 'rounded-bl-md border border-slate-200 bg-white text-slate-800 shadow-xs'
                            }`}
                          >
                            <p className="whitespace-pre-line">{msg.text}</p>
                            <div
                              className={`mt-1.5 flex items-center justify-between gap-3 text-[10px] ${
                                isUser
                                  ? 'text-slate-300'
                                  : isSystemError
                                    ? 'text-rose-500'
                                    : 'text-slate-400'
                              }`}
                            >
                              <span>{msg.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {isSending && (
                      <div className="flex items-start">
                        <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 shadow-xs">
                          <span className="flex gap-1">
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-500 [animation-delay:0ms]" />
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-500 [animation-delay:150ms]" />
                            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-500 [animation-delay:300ms]" />
                          </span>
                          Consultando agente en Azure AI Foundry...
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {voiceFeedback && (
                    <div className="flex items-start justify-between gap-2 border-t border-amber-200 bg-amber-50 px-4 py-2 text-[11px] text-amber-900">
                      <span>{voiceFeedback}</span>
                      <button
                        type="button"
                        onClick={() => setVoiceFeedback(null)}
                        className="font-semibold underline"
                      >
                        Cerrar
                      </button>
                    </div>
                  )}

                  {/* Input Footer */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleSend();
                    }}
                    className="border-t border-slate-200 bg-white p-3"
                  >
                    <div className="flex items-center gap-2">
                      {configState.voiceEnabled && (
                        <button
                          type="button"
                          onClick={() => void handleMicClick()}
                          disabled={isSending || isRecordingVoice}
                          title={
                            speechStatus.available
                              ? 'Hablar usando Azure AI Speech'
                              : speechStatus.reason
                          }
                          aria-label="Entrada de voz"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                            isRecordingVoice
                              ? 'bg-rose-600 text-white'
                              : speechStatus.available
                                ? 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-600'
                                : 'bg-slate-100 text-slate-400 hover:bg-amber-50 hover:text-amber-700'
                          }`}
                        >
                          <Mic className="h-4 w-4" />
                        </button>
                      )}

                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Escribe tu consulta..."
                        className="h-10 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                      />

                      <button
                        type="submit"
                        disabled={!inputText.trim() || isSending}
                        aria-label="Enviar mensaje"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-navy-900 to-sky-600 text-white transition hover:from-navy-800 hover:to-sky-500 disabled:opacity-45"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger */}
      <button
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        aria-label={isOpen ? 'Cerrar asistente' : 'Abrir chat de inteligencia artificial'}
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-navy-950 via-navy-800 to-sky-600 p-1.5 pr-4 text-white shadow-xl shadow-navy-950/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
      >
        {!isOpen && (
          <span className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2 border-sky-400/60" />
        )}
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
          {isOpen ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5 text-sky-300" />}
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
            Asistente Azure AI
          </span>
          <span className="block font-display text-xs font-bold">
            {isOpen ? 'Cerrar chat' : '¿Necesitas ayuda?'}
          </span>
        </span>
      </button>
    </div>
  );
}
