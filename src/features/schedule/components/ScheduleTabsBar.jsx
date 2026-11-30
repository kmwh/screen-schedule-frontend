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
    <div className="px-5 py-2.5 border-b border-white/[0.06] bg-[#101114] flex items-center justify-between gap-3 overflow-x-auto scrollbar-thin">
      <div className="flex items-center gap-2 flex-wrap min-w-0">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mr-1 flex-shrink-0 select-none">
          <Calendar className="w-3.5 h-3.5 text-[#5ea881]" />
          <span>스케줄:</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {schedules.map((sch) => {
            const isActive = sch.id === activeScheduleId;
            const count = (sch.items || []).length;
            return (
              <div
                key={sch.id}
                onClick={() => onSelect(sch.id)}
                className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border select-none ${
                  isActive
                    ? 'bg-[#5ea881]/15 text-white border-[#5ea881]/50 shadow-xs ring-1 ring-[#5ea881]/25'
                    : 'bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] border-white/[0.06]'
                }`}
                title={`'${sch.name}' 스케줄 선택 (일정 ${count}개)`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5ea881] flex-shrink-0" />
                )}
                <span className="truncate max-w-[130px]">{sch.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono flex-shrink-0 ${
                    isActive
                      ? 'bg-[#5ea881]/20 text-[#71cf9d]'
                      : 'bg-white/[0.06] text-zinc-400'
                  }`}
                >
                  {count}
                </span>

                {isActive && (
                  <div
                    className="flex items-center gap-0.5 ml-1 pl-1 border-l border-white/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onRename(sch)}
                      className="p-1 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                      title="스케줄 이름 변경"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicate(sch.id)}
                      className="p-1 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                      title="스케줄 복제"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    {schedules.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDelete(sch.id)}
                        className="p-1 rounded-md hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 transition-colors"
                        title="스케줄 삭제"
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
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] text-[#71cf9d] hover:text-[#8ee6b4] text-xs font-medium border border-dashed border-[#5ea881]/40 hover:border-[#5ea881] transition-all cursor-pointer shadow-xs active:scale-[0.98]"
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
