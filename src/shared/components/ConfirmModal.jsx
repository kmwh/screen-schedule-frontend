import React, { useEffect } from 'react';
import { AlertTriangle, HelpCircle, X } from 'lucide-react';

export const ConfirmModal = ({
  isOpen,
  title,
  description,
  confirmLabel = '확인',
  cancelLabel = '취소',
  tone = 'danger',
  onClose,
  onConfirm,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isDanger = tone === 'danger';
  const Icon = isDanger ? AlertTriangle : HelpCircle;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none animate-studio-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div
        className="relative w-full max-w-sm bg-[#13151a] border border-white/[0.1] rounded-2xl shadow-2xl studio-bevel p-5 text-xs animate-studio-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 mb-3.5 pr-6">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
              isDanger
                ? 'bg-rose-500/[0.12] border-rose-500/30 text-rose-400'
                : 'bg-[#5ea881]/15 border-[#5ea881]/30 text-[#71cf9d]'
            }`}
          >
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0 pt-0.5">
            <h3 id="confirm-modal-title" className="font-semibold text-zinc-100 text-sm tracking-tight">
              {title}
            </h3>
            {description && (
              <p className="text-[11.5px] text-zinc-400 leading-relaxed mt-1.5">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm?.();
              onClose();
            }}
            className={`px-4 py-1.5 rounded-lg font-semibold text-xs transition-all active:scale-[0.98] cursor-pointer ${
              isDanger
                ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-sm shadow-rose-950/50'
                : 'bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 shadow-sm'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
