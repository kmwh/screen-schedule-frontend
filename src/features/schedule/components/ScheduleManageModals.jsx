import React, { useEffect, useRef } from 'react';
import { Calendar, Edit2, X } from 'lucide-react';

export const CreateScheduleModal = ({
  isOpen,
  name,
  copyCurrentEvents,
  activeScheduleName,
  activeItemCount,
  onNameChange,
  onCopyChange,
  onClose,
  onSubmit,
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-studio-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#13151a] border border-white/[0.1] rounded-2xl shadow-2xl studio-bevel w-full max-w-md overflow-hidden select-none animate-studio-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] bg-[#101216]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
              <Calendar className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-[13px] font-semibold text-zinc-100">새 스케줄 생성</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="text-zinc-400 hover:text-zinc-100 p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
              스케줄 이름
            </label>
            <input
              type="text"
              ref={inputRef}
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="예: 2학기 시간표, 운동 루틴, 시험 기간 등"
              maxLength={40}
              className="w-full bg-white/[0.03] border border-white/[0.09] focus:border-[#5ea881]/60 focus:ring-2 focus:ring-[#5ea881]/20 rounded-xl px-3 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none transition-all"
            />
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.025] border border-white/[0.07] cursor-pointer hover:bg-white/[0.045] transition-colors">
            <input
              type="checkbox"
              checked={copyCurrentEvents}
              onChange={(e) => onCopyChange(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded accent-[#5ea881] bg-white/[0.04] border-white/20 cursor-pointer flex-shrink-0"
            />
            <div className="text-xs">
              <span className="text-zinc-200 font-medium">현재 스케줄 일정 복사</span>
              <span className="text-zinc-500 block text-[11px] mt-0.5 leading-relaxed">
                &apos;{activeScheduleName}&apos;의 일정({activeItemCount}개)과 시간 설정을 복사합니다.
              </span>
            </div>
          </label>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold shadow-sm transition-all cursor-pointer active:scale-[0.98]"
            >
              생성하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const RenameScheduleModal = ({
  isOpen,
  name,
  onNameChange,
  onClose,
  onSubmit,
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 50);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-studio-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#13151a] border border-white/[0.1] rounded-2xl shadow-2xl studio-bevel w-full max-w-sm overflow-hidden select-none animate-studio-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] bg-[#101216]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
              <Edit2 className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-[13px] font-semibold text-zinc-100">스케줄 이름 변경</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="text-zinc-400 hover:text-zinc-100 p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
              새 이름
            </label>
            <input
              type="text"
              ref={inputRef}
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              maxLength={40}
              className="w-full bg-white/[0.03] border border-white/[0.09] focus:border-[#5ea881]/60 focus:ring-2 focus:ring-[#5ea881]/20 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none transition-all"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold shadow-sm transition-all cursor-pointer active:scale-[0.98]"
            >
              변경 완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
