import React from 'react';
import { AlertCircle, RotateCcw, X } from 'lucide-react';

export const ResetModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-sm bg-[#191b22] border border-[#2c2f3d] rounded-xl shadow-2xl p-5 text-xs">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded text-[#7d8191] hover:text-[#dadde6] transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-md bg-[#22242d] border border-[#313442] flex items-center justify-center text-[#cfd3e0] flex-shrink-0">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-[#dadde6]">데이터 전체 초기화</h3>
            <p className="text-[11px] text-[#7d8191]">모든 작업 내용이 삭제됩니다.</p>
          </div>
        </div>

        <p className="text-[#8e92a2] leading-relaxed mb-5 text-[11px]">
          브라우저에 저장된 1주 스케줄, 할 일 목록, 스타일 커스텀 설정이 모두 초기 기본값으로 리셋됩니다. 계속 진행하시겠습니까?
        </p>

        <div className="flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-md text-[#8e92a2] hover:text-[#dadde6] transition-colors"
          >
            취소
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 font-medium transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>초기화 실행</span>
          </button>
        </div>
      </div>
    </div>
  );
};
