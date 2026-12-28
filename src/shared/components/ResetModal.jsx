import React, { useEffect } from 'react';
import { AlertCircle, RotateCcw, X } from 'lucide-react';

export const ResetModal = ({ isOpen, onClose, onConfirm }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none animate-studio-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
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

        <div className="flex items-center gap-3 mb-3.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/[0.12] border border-rose-500/30 flex items-center justify-center text-rose-400 flex-shrink-0">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100 text-sm tracking-tight">데이터 전체 초기화</h3>
            <p className="text-[11px] text-zinc-500 mt-0.5">모든 작업 내용이 기본값으로 되돌아갑니다.</p>
          </div>
        </div>

        <p className="text-zinc-400 leading-relaxed mb-5 text-[11.5px]">
          브라우저에 저장된 1주 스케줄, 할 일 목록, 스타일 커스텀 설정이 모두 초기 기본값으로 리셋됩니다. 계속 진행하시겠습니까?
        </p>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
          >
            취소
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-semibold text-xs transition-all shadow-sm active:scale-[0.98] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>초기화 실행</span>
          </button>
        </div>
      </div>
    </div>
  );
};
