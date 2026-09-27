import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-fadeIn max-w-sm">
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#1f212a] border border-[#313444] shadow-xl text-xs text-[#dadde6]">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
        <span className="font-normal">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 p-0.5 rounded text-[#7d8191] hover:text-[#dadde6] transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
