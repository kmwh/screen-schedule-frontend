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
    return () => clearTimeout(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#1e2029] border border-[#2e3142] rounded-xl shadow-2xl w-full max-w-md p-5 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#2a2d3c]">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#5ea881]" />
            <h3 className="text-sm font-semibold text-zinc-100">새 스케줄 생성</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-200 p-1 rounded-md hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              스케줄 이름
            </label>
            <input
              type="text"
              ref={inputRef}
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="예: 2학기 시간표, 운동 루틴, 시험 기간 등"
              maxLength={40}
              className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/40 rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none transition-colors"
            />
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] cursor-pointer hover:bg-white/[0.04] transition-colors">
            <input
              type="checkbox"
              checked={copyCurrentEvents}
              onChange={(e) => onCopyChange(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded accent-[#5ea881] bg-white/[0.04] border-white/20 cursor-pointer flex-shrink-0"
            />
            <div className="text-xs">
              <span className="text-zinc-200 font-medium">현재 스케줄 일정 복사</span>
              <span className="text-zinc-500 block text-[11px] mt-0.5 leading-relaxed">
                '{activeScheduleName}'의 일정({activeItemCount}개)과 시간 설정을 복사하여 생성합니다.
              </span>
            </div>
          </label>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold shadow-xs transition-colors cursor-pointer active:scale-[0.98]"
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
    return () => clearTimeout(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#131418] border border-white/[0.08] rounded-xl shadow-2xl w-full max-w-sm p-5 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <Edit2 className="w-4 h-4 text-[#5ea881]" />
            <h3 className="text-sm font-semibold text-zinc-100">스케줄 이름 변경</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-200 p-1 rounded-md hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              새 이름
            </label>
            <input
              type="text"
              ref={inputRef}
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              maxLength={40}
              className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/40 rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold shadow-xs transition-colors cursor-pointer active:scale-[0.98]"
            >
              변경 완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
