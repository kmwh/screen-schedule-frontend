import React, { useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const typeConfig = {
    success: {
      icon: CheckCircle2,
      iconColor: 'text-[#71cf9d]',
      bgColor: 'bg-[#5ea881]/15',
      borderColor: 'border-[#5ea881]/30',
    },
    error: {
      icon: AlertCircle,
      iconColor: 'text-rose-400',
      bgColor: 'bg-rose-500/15',
      borderColor: 'border-rose-500/30',
    },
    info: {
      icon: Info,
      iconColor: 'text-blue-400',
      bgColor: 'bg-blue-500/15',
      borderColor: 'border-blue-500/30',
    },
  };

  const config = typeConfig[type] || typeConfig.success;
  const Icon = config.icon;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200 max-w-sm select-none">
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#14151a] border border-white/[0.1] shadow-2xl text-xs text-zinc-200 backdrop-blur-md">
        <Icon className={`w-4 h-4 flex-shrink-0 ${config.iconColor}`} />
        <span className="font-medium leading-relaxed">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
