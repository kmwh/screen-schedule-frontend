import React from 'react';
import { Plus, Trash2, Clock } from 'lucide-react';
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
    <div className="px-5 py-3 border-b border-white/[0.06] bg-[#0e0f12] flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAddEvent}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold shadow-xs transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>일정 추가</span>
        </button>

        <button
          type="button"
          onClick={onClearAll}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>비우기</span>
        </button>

        <span className="text-white/10 mx-0.5">|</span>

        <DriveSyncActions
          authReason="save_schedule"
          subjectLabel="스케줄"
          onSave={onSaveSchedule}
          onLoad={onLoadSchedule}
        />
      </div>

      <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
        <Clock className="w-3.5 h-3.5 text-zinc-500" />
        <span className="text-zinc-500 font-sans">시간대:</span>
        <select
          value={startHour}
          onChange={(e) => onStartHourChange(e.target.value)}
          className="bg-white/[0.03] border border-white/[0.08] rounded-md px-2 py-1 text-zinc-200 text-xs focus:outline-none focus:border-[#5ea881]/60"
        >
          {Array.from({ length: 24 }, (_, i) => i).map((h) => (
            <option key={h} value={h} className="bg-[#15161c] text-zinc-200">
              {String(h).padStart(2, '0')}:00
            </option>
          ))}
        </select>
        <span className="text-zinc-600">~</span>
        <select
          value={endHour}
          onChange={(e) => onEndHourChange(e.target.value)}
          className="bg-white/[0.03] border border-white/[0.08] rounded-md px-2 py-1 text-zinc-200 text-xs focus:outline-none focus:border-[#5ea881]/60"
        >
          {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
            <option key={h} value={h} className="bg-[#15161c] text-zinc-200">
              {String(h).padStart(2, '0')}:00
            </option>
          ))}
        </select>

        <span className="text-white/10 mx-1">|</span>
        <span className="text-zinc-500 font-sans text-xs">총 {itemCount}개</span>
      </div>
    </div>
  );
};
