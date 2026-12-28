import React, { useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast = ({ toastKey, message, type = 'success', onClose, duration = 3200 }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [toastKey, message, duration, onClose]);

  if (!message) return null;

  const typeConfig = {
    success: {
      icon: CheckCircle2,
      iconColor: 'text-[#71cf9d]',
      badgeBg: 'bg-[#5ea881]/15 border-[#5ea881]/30',
      ring: 'border-[#5ea881]/25',
    },
    error: {
      icon: AlertCircle,
      iconColor: 'text-rose-400',
      badgeBg: 'bg-rose-500/15 border-rose-500/30',
      ring: 'border-rose-500/25',
    },
    info: {
      icon: Info,
      iconColor: 'text-sky-400',
      badgeBg: 'bg-sky-500/15 border-sky-500/30',
      ring: 'border-sky-500/25',
    },
  };

  const config = typeConfig[type] || typeConfig.success;
  const Icon = config.icon;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 right-5 z-50 animate-studio-toast max-w-sm select-none"
    >
      <div
        className={`flex items-center gap-2.5 pl-2.5 pr-3 py-2.5 rounded-2xl studio-glass ${config.ring} text-xs text-zinc-100`}
      >
        <div
          className={`w-6 h-6 rounded-lg border flex items-center justify-center flex-shrink-0 ${config.badgeBg}`}
        >
          <Icon className={`w-3.5 h-3.5 ${config.iconColor}`} />
        </div>
        <span className="font-medium leading-snug text-[12px] text-zinc-100">{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="알림 닫기"
          className="ml-1.5 p-1 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer flex-shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
