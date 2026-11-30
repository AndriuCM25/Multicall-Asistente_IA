import { User, Bot, Sparkles } from 'lucide-react';
import type { AssistantRole } from '../../types';

interface AvatarDisplayProps {
  role: AssistantRole;
  isActive?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarDisplay({ role, isActive = false, size = 'md' }: AvatarDisplayProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-20 w-20',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-10 w-10',
  };

  const avatarInfo = {
    ventas: {
      name: 'Claudia',
      color: 'from-[#DA291C] to-rose-600',
      bgColor: 'bg-gradient-to-br from-[#DA291C]/10 to-rose-100',
      icon: User,
    },
    soporte: {
      name: 'Leo',
      color: 'from-sky-500 to-navy-800',
      bgColor: 'bg-gradient-to-br from-sky-50 to-navy-50',
      icon: Bot,
    },
  };

  const info = avatarInfo[role];
  const Icon = info.icon;

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Avatar principal */}
      <div
        className={`${sizeClasses[size]} ${info.bgColor} flex items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform ${
          isActive ? 'scale-110' : ''
        }`}
      >
        <div className={`bg-gradient-to-br ${info.color} rounded-full p-2`}>
          <Icon className={`${iconSizes[size]} text-white`} />
        </div>
      </div>

      {/* Indicador de actividad */}
      {isActive && (
        <>
          <span className="absolute -top-1 -right-1">
            <span className="relative flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500 border-2 border-white"></span>
            </span>
          </span>
          
          {/* Sparkle effect */}
          <Sparkles className="absolute -top-2 -left-2 h-5 w-5 text-amber-400 animate-pulse" />
        </>
      )}

      {/* Nombre del agente */}
      {size !== 'sm' && (
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-xs font-semibold text-slate-700">{info.name}</span>
        </div>
      )}
    </div>
  );
}
