import { useState } from 'react';
import { Video, VideoOff, User, Bot, Sparkles, ArrowLeft } from 'lucide-react';
import type { AssistantRole } from '../../types';
import { assistantsData } from '../../data/assistantsData';

interface AvatarViewProps {
  role: AssistantRole;
  isActive: boolean;
  isSpeaking?: boolean; // 🔊 Nuevo: indica si está hablando
  onBack: () => void;
}

export function AvatarView({ role, isActive, isSpeaking = false, onBack }: AvatarViewProps) {
  const [showAvatar, setShowAvatar] = useState(true);

  const avatarInfo = {
    ventas: {
      name: 'Claudia',
      fullName: 'Claudia',
      title: assistantsData.ventas.title,
      subtitle: assistantsData.ventas.subtitle,
      gradientFrom: '#DA291C',
      gradientTo: '#b31b10',
      bgGradient: 'from-rose-50 to-red-50',
      icon: User,
      description: 'Especialista en planes de internet, TV y telefonía',
    },
    soporte: {
      name: 'Leo',
      fullName: 'Leo',
      title: assistantsData.soporte.title,
      subtitle: assistantsData.soporte.subtitle,
      gradientFrom: '#0ea5e9',
      gradientTo: '#0c4a6e',
      bgGradient: 'from-sky-50 to-blue-50',
      icon: Bot,
      description: 'Especialista en soporte técnico y troubleshooting',
    },
  };

  const info = avatarInfo[role];
  const Icon = info.icon;

  if (!showAvatar) {
    return (
      <div className="flex items-center justify-center py-4">
        <button
          onClick={() => setShowAvatar(true)}
          className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
        >
          <Video className="h-4 w-4" />
          Mostrar Avatar
        </button>
      </div>
    );
  }

  return (
    <div className={`relative bg-gradient-to-br ${info.bgGradient} px-6 py-8`}>
      {/* Botón de regresar */}
      <button
        onClick={onBack}
        className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/80 text-slate-700 hover:bg-white"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>

      {/* Botón para ocultar avatar */}
      <button
        onClick={() => setShowAvatar(false)}
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/80 text-slate-700 hover:bg-white"
      >
        <VideoOff className="h-4 w-4" />
      </button>

      <div className="flex flex-col items-center text-center">
        {/* Avatar Container */}
        <div className="relative">
          {/* Círculo exterior animado */}
          {isActive && (
            <>
              <div className="absolute inset-0 -m-4 animate-pulse rounded-full bg-gradient-to-br from-amber-400/30 to-orange-400/30 blur-xl" />
              <div className="absolute -right-2 -top-2 animate-bounce">
                <Sparkles className="h-6 w-6 text-amber-400" />
              </div>
            </>
          )}

          {/* Avatar principal */}
          <div
            className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-white shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${info.gradientFrom} 0%, ${info.gradientTo} 100%)`,
            }}
          >
            <Icon className="h-16 w-16 text-white" />

            {/* Efecto de boca hablando */}
            {isSpeaking && (
              <div className="absolute bottom-6 left-1/2 h-2 w-6 -translate-x-1/2 animate-pulse rounded-full bg-white/80" />
            )}

            {/* Indicador de actividad */}
            {isActive && (
              <span className="absolute -bottom-2 -right-2">
                <span className="relative flex h-6 w-6">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-6 w-6 rounded-full border-2 border-white bg-emerald-500"></span>
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Información del agente */}
        <div className="mt-6 space-y-2">
          <h3 className="font-display text-2xl font-bold text-slate-900">
            {info.fullName}
          </h3>
          <p className="text-sm font-semibold text-slate-600">{info.title}</p>
          <p className="max-w-xs text-xs text-slate-500">{info.description}</p>

          {/* Estado */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold">
            {isSpeaking ? (
              <>
                {/* Indicador de audio con ondas animadas */}
                <span className="flex items-center gap-0.5">
                  <span className="h-2 w-0.5 animate-pulse rounded-full bg-blue-500 [animation-delay:0ms]" />
                  <span className="h-3 w-0.5 animate-pulse rounded-full bg-blue-500 [animation-delay:150ms]" />
                  <span className="h-4 w-0.5 animate-pulse rounded-full bg-blue-500 [animation-delay:300ms]" />
                  <span className="h-3 w-0.5 animate-pulse rounded-full bg-blue-500 [animation-delay:450ms]" />
                  <span className="h-2 w-0.5 animate-pulse rounded-full bg-blue-500 [animation-delay:600ms]" />
                </span>
                <span className="text-blue-600">Hablando...</span>
              </>
            ) : (
              <>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? 'animate-pulse bg-emerald-500' : 'bg-slate-400'
                  }`}
                />
                {isActive ? 'Procesando...' : 'En línea'}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
