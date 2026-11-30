import React from 'react';
import { FolderPlus, Sparkles, CheckCircle2 } from 'lucide-react';
import { DriveSyncActions } from '@/features/google-sync';
import { MAX_TODO_SECTIONS } from '../constants';

export const TodoToolbar = ({
  sectionCount,
  totalItemCount,
  onStartAddSection,
  onLoadSample,
  onClearCompleted,
  onSaveTodo,
  onLoadTodo,
}) => {
  const isMaxSections = sectionCount >= MAX_TODO_SECTIONS;

  return (
    <div className="px-5 py-3 border-b border-white/[0.06] bg-[#0e0f12] flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onStartAddSection}
          disabled={isMaxSections}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-all cursor-pointer ${
            isMaxSections
              ? 'bg-white/[0.04] text-zinc-500 cursor-not-allowed border border-white/[0.08]'
              : 'bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 active:scale-[0.98]'
          }`}
        >
          <FolderPlus className="w-3.5 h-3.5" />
          <span>섹션 추가</span>
        </button>

        <button
          type="button"
          onClick={onLoadSample}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] text-xs transition-colors border border-white/[0.08] cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#5ea881]" />
          <span>샘플 불러오기</span>
        </button>

        <button
          type="button"
          onClick={onClearCompleted}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] text-xs transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>완료 항목 정리</span>
        </button>

        <span className="text-white/10 mx-0.5">|</span>

        <DriveSyncActions
          authReason="save_todo"
          subjectLabel="할 일"
          onSave={onSaveTodo}
          onLoad={onLoadTodo}
        />
      </div>

      <div className="text-xs text-zinc-500 font-mono">
        총 {totalItemCount}개 할 일
      </div>
    </div>
  );
};
