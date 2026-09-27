import React from 'react';
import { AlertTriangle, RotateCcw, X } from 'lucide-react';

export const ResetModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-sm bg-[#18181b] border border-[#27272a] rounded-2xl shadow-2xl p-6 overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 flex-shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">데이터 전체 초기화</h3>
            <p className="text-xs text-zinc-400">모든 작업 내용이 삭제됩니다.</p>
          </div>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed mb-6">
          브라우저 <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-blue-400 font-mono text-[11px]">localStorage</code>에
          저장된 1주 스케줄, 할 일 목록, 스타일 커스텀 설정이 모두 초기 기본값으로 리셋됩니다. 계속 진행하시겠습니까?
        </p>

        <div className="flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
          >
            취소
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md shadow-rose-600/20 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>초기화 실행</span>
          </button>
        </div>
      </div>
    </div>
  );
};
