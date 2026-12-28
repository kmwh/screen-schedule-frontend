import React from 'react';
import { Plus, Trash2, Clock, MousePointerClick } from 'lucide-react';
import { DriveSyncActions } from '@/features/google-sync';

export const ScheduleToolbar = ({
  startHour,
  endHour,
  itemCount,
  onAddEvent,
  onClearAll,
  onStartHourChange,
  onEndHourChange,
  onSaveSchedule,
  onLoadSchedule,
}) => {
  return (
    <div className="px-5 py-2.5 border-b border-white/[0.06] bg-[#0d0e12] flex flex-wrap items-center justify-between gap-2.5 flex-shrink-0">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={onAddEvent}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold shadow-sm transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.4]" />
          <span>일정 추가</span>
        </button>

        <button
          type="button"
          onClick={onClearAll}
          disabled={itemCount === 0}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 disabled:opacity-35 disabled:pointer-events-none text-xs transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>비우기</span>
        </button>

        <div className="w-px h-4 bg-white/[0.08] mx-0.5" />

        <DriveSyncActions
          authReason="save_schedule"
          subjectLabel="스케줄"
          onSave={onSaveSchedule}
          onLoad={onLoadSchedule}
        />
      </div>

      <div className="flex items-center gap-2.5 text-xs">
        <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
          <MousePointerClick className="w-3 h-3 text-zinc-600" />
          <span>빈 칸 드래그로 빠른 등록</span>
        </span>

        {/* Unified Time Range Selector Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#14161c] border border-white/[0.07] text-zinc-400 font-mono tabular-nums">
          <Clock className="w-3 h-3 text-zinc-500 flex-shrink-0" />
          <select
            aria-label="표시 시작 시간"
            value={startHour}
            onChange={(e) => onStartHourChange(e.target.value)}
            className="bg-transparent text-zinc-200 text-[11.5px] focus:outline-none cursor-pointer hover:text-white"
          >
            {Array.from({ length: 24 }, (_, i) => i).map((h) => (
              <option
                key={h}
                value={h}
                disabled={h >= endHour}
                className="bg-[#15161c] text-zinc-200 disabled:text-zinc-600"
              >
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>
          <span className="text-zinc-600">–</span>
          <select
            aria-label="표시 종료 시간"
            value={endHour}
            onChange={(e) => onEndHourChange(e.target.value)}
            className="bg-transparent text-zinc-200 text-[11.5px] focus:outline-none cursor-pointer hover:text-white"
          >
            {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
              <option
                key={h}
                value={h}
                disabled={h <= startHour}
                className="bg-[#15161c] text-zinc-200 disabled:text-zinc-600"
              >
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>
        </div>

        <span className="px-2 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[11px] text-zinc-400 font-mono tabular-nums">
          총 <strong className="text-zinc-200 font-semibold">{itemCount}</strong>개
        </span>
      </div>
    </div>
  );
};
