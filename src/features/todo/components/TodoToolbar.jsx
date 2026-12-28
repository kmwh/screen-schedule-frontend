import React from 'react';
import { FolderPlus, Sparkles, CheckCircle2 } from 'lucide-react';
import { DriveSyncActions } from '@/features/google-sync';
import { MAX_TODO_SECTIONS } from '../constants';

export const TodoToolbar = ({
  sectionCount,
  totalItemCount,
  completedItemCount = 0,
  onStartAddSection,
  onLoadSample,
  onClearCompleted,
  onSaveTodo,
  onLoadTodo,
}) => {
  const isMaxSections = sectionCount >= MAX_TODO_SECTIONS;
  const progressPercent =
    totalItemCount > 0 ? Math.round((completedItemCount / totalItemCount) * 100) : 0;

  return (
    <div className="px-5 py-2.5 border-b border-white/[0.06] bg-[#0d0e12] flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={onStartAddSection}
          disabled={isMaxSections}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer ${
            isMaxSections
              ? 'bg-white/[0.04] text-zinc-500 cursor-not-allowed border border-white/[0.08]'
              : 'bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 active:scale-[0.98]'
          }`}
          title={isMaxSections ? `섹션은 최대 ${MAX_TODO_SECTIONS}개까지 생성 가능합니다.` : '새 카테고리 섹션 추가'}
        >
          <FolderPlus className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>섹션 추가</span>
          <span
            className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded ${
              isMaxSections ? 'bg-white/[0.05] text-zinc-500' : 'bg-black/15 text-zinc-950/80'
            }`}
          >
            {sectionCount}/{MAX_TODO_SECTIONS}
          </span>
        </button>

        <button
          type="button"
          onClick={onLoadSample}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-300 hover:text-white bg-white/[0.025] hover:bg-white/[0.06] text-xs transition-colors border border-white/[0.07] cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#71cf9d]" />
          <span>샘플 불러오기</span>
        </button>

        <button
          type="button"
          onClick={onClearCompleted}
          disabled={completedItemCount === 0}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] disabled:opacity-35 disabled:pointer-events-none text-xs transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>완료 정리</span>
          {completedItemCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-md bg-white/[0.06] text-zinc-300 font-mono tabular-nums text-[10px]">
              {completedItemCount}
            </span>
          )}
        </button>

        <div className="w-px h-4 bg-white/[0.08] mx-0.5" />

        <DriveSyncActions
          authReason="save_todo"
          subjectLabel="할 일"
          onSave={onSaveTodo}
          onLoad={onLoadTodo}
        />
      </div>

      {/* Overall Completion Progress Pill */}
      <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#14161c] border border-white/[0.07]">
        <div className="w-20 h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#5ea881] to-[#7bd9a7] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="text-[11px] font-mono tabular-nums text-zinc-400">
          <strong className="text-[#71cf9d] font-semibold">{progressPercent}%</strong>
          <span className="mx-1 text-zinc-600">·</span>
          <span>
            {completedItemCount}/{totalItemCount}
          </span>
        </span>
      </div>
    </div>
  );
};
