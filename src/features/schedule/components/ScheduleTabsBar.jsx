import React from 'react';
import { Calendar, Plus, Edit2, Copy, Trash2 } from 'lucide-react';

export const ScheduleTabsBar = ({
  schedules,
  activeScheduleId,
  onSelect,
  onRename,
  onDuplicate,
  onDelete,
  onCreate,
}) => {
  return (
    <div className="px-5 py-2 border-b border-white/[0.06] bg-[#101115] flex items-center justify-between gap-3 overflow-x-auto flex-shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 mr-0.5 flex-shrink-0 select-none">
          <Calendar className="w-3.5 h-3.5 text-[#5ea881]" />
          <span className="hidden sm:inline">시간표</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {schedules.map((sch) => {
            const isActive = sch.id === activeScheduleId;
            const count = (sch.items || []).length;
            return (
              <div
                key={sch.id}
                onClick={() => onSelect(sch.id)}
                className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer border select-none ${
                  isActive
                    ? 'bg-[#171a20] text-zinc-100 font-medium border-[#5ea881]/40 studio-bevel shadow-sm'
                    : 'bg-white/[0.02] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05] border-white/[0.05]'
                }`}
                title={`'${sch.name}' 스케줄 선택 (일정 ${count}개)`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${
                    isActive ? 'bg-[#71cf9d]' : 'bg-zinc-600 group-hover:bg-zinc-400'
                  }`}
                />
                <span className="truncate max-w-[136px]">{sch.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono tabular-nums flex-shrink-0 ${
                    isActive
                      ? 'bg-[#5ea881]/[0.18] text-[#71cf9d]'
                      : 'bg-white/[0.05] text-zinc-500'
                  }`}
                >
                  {count}
                </span>

                {isActive && (
                  <div
                    className="flex items-center gap-0.5 ml-1 pl-1.5 border-l border-white/[0.09]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onRename(sch)}
                      className="p-1 rounded-md hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
                      title="스케줄 이름 변경"
                      aria-label="스케줄 이름 변경"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicate(sch.id)}
                      className="p-1 rounded-md hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
                      title="스케줄 복제"
                      aria-label="스케줄 복제"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    {schedules.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDelete(sch.id)}
                        className="p-1 rounded-md hover:bg-rose-500/15 text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
                        title="스케줄 삭제"
                        aria-label="스케줄 삭제"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={onCreate}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-transparent hover:bg-[#5ea881]/10 text-[#71cf9d] hover:text-[#92e6b9] text-xs font-medium border border-dashed border-[#5ea881]/35 hover:border-[#5ea881]/70 transition-all cursor-pointer active:scale-[0.98]"
            title="새로운 스케줄 생성"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>새 스케줄</span>
          </button>
        </div>
      </div>
    </div>
  );
};
