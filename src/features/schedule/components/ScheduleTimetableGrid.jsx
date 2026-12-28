import React from 'react';
import { X } from 'lucide-react';
import { getTagData } from '@/shared/constants/colors';
import { hexToRgba } from '@/shared/utils/colorUtils';
import { DAYS_OF_WEEK, HOUR_HEIGHT } from '../constants';
import { formatMinutesToTime } from '../utils/scheduleLayout';

const JS_DAY_TO_KEY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function formatDurationKorean(minutes) {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs > 0 && mins > 0) return `${hrs}시간 ${mins}분`;
  if (hrs > 0) return `${hrs}시간`;
  return `${mins}분`;
}

export const ScheduleTimetableGrid = ({
  gridContainerRef,
  hours,
  startHour,
  totalHeight,
  layoutItems,
  creatingDrag,
  onColumnMouseDown,
  onItemClick,
  onResizeMouseDown,
  onDeleteGroup,
}) => {
  const todayKey = JS_DAY_TO_KEY[new Date().getDay()];

  return (
    <div className="flex-1 overflow-auto p-4 md:p-5">
      <div className="min-w-[800px] studio-card rounded-2xl overflow-hidden">
        {/* Sticky Day Header Row (Notion Calendar inspired) */}
        <div className="grid grid-cols-[68px_repeat(7,1fr)] bg-[#14161c]/95 backdrop-blur-sm border-b border-white/[0.07] text-xs sticky top-0 z-20">
          <div className="py-2.5 px-2 flex items-center justify-center text-zinc-500 border-r border-white/[0.06] font-mono text-[10px] tracking-wider uppercase">
            TIME
          </div>
          {DAYS_OF_WEEK.map((d) => {
            const isToday = d.key === todayKey;
            return (
              <div
                key={d.key}
                className={`py-2.5 px-2 text-center border-r last:border-r-0 border-white/[0.06] transition-colors ${
                  isToday ? 'bg-[#5ea881]/[0.07]' : ''
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  <span
                    className={`text-[10px] uppercase tracking-widest font-mono font-medium ${
                      isToday ? 'text-[#71cf9d]' : 'text-zinc-500'
                    }`}
                  >
                    {d.en}
                  </span>
                  {isToday && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#71cf9d]" title="오늘" />
                  )}
                </div>
                <div
                  className={`text-xs font-semibold mt-0.5 ${
                    isToday ? 'text-white' : 'text-zinc-200'
                  }`}
                >
                  {d.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Timetable Body */}
        <div
          className="grid grid-cols-[68px_1fr] relative"
          style={{ height: `${totalHeight}px` }}
        >
          {/* Time Axis Column */}
          <div className="border-r border-white/[0.06] bg-[#0e1014]/80 flex flex-col h-full z-10 select-none">
            {hours.map((hour) => (
              <div
                key={hour}
                style={{ height: `${HOUR_HEIGHT}px` }}
                className="px-2 text-right text-[10.5px] text-zinc-500 font-mono tabular-nums border-b border-white/[0.04] flex items-start justify-end pt-1.5 pr-2.5"
              >
                {String(hour).padStart(2, '0')}:00
              </div>
            ))}
          </div>

          {/* 7-Days Continuous Grid Canvas */}
          <div
            ref={gridContainerRef}
            className="relative h-full w-full overflow-hidden"
          >
            {/* Layer 1: Background Columns, Half-hour Sub-lines & Drag-to-Create */}
            <div className="grid grid-cols-7 h-full w-full absolute inset-0 z-0">
              {DAYS_OF_WEEK.map((d) => {
                const isToday = d.key === todayKey;
                const dragStartM =
                  creatingDrag && creatingDrag.dayKey === d.key
                    ? Math.min(creatingDrag.startM, creatingDrag.currentM)
                    : 0;
                const dragEndM =
                  creatingDrag && creatingDrag.dayKey === d.key
                    ? Math.max(creatingDrag.startM, creatingDrag.currentM)
                    : 0;

                return (
                  <div
                    key={d.key}
                    onMouseDown={(e) => onColumnMouseDown(e, d.key)}
                    className={`relative h-full border-r last:border-r-0 border-white/[0.05] cursor-crosshair ${
                      isToday ? 'bg-[#5ea881]/[0.022]' : ''
                    }`}
                    title={`${d.label}: 클릭하거나 드래그하여 일정 추가`}
                  >
                    {hours.map((hour) => (
                      <div
                        key={hour}
                        style={{ height: `${HOUR_HEIGHT}px` }}
                        className="relative border-b border-white/[0.045] hover:bg-white/[0.018] transition-colors pointer-events-none"
                      >
                        {/* Subtle 30-minute guideline */}
                        <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-white/[0.025]" />
                      </div>
                    ))}

                    {creatingDrag && creatingDrag.dayKey === d.key && creatingDrag.isDragging && (
                      <div
                        style={{
                          top: `${((dragStartM - startHour * 60) / 60) * HOUR_HEIGHT}px`,
                          height: `${Math.max(22, ((dragEndM - dragStartM) / 60) * HOUR_HEIGHT)}px`,
                          left: '3px',
                          right: '3px',
                        }}
                        className="absolute rounded-lg bg-[#5ea881]/[0.22] border border-[#71cf9d]/80 z-30 pointer-events-none px-2 py-1.5 flex flex-col justify-between shadow-lg backdrop-blur-[2px]"
                      >
                        <div className="flex items-center justify-between gap-1 text-[10px] font-mono tabular-nums text-[#8ee6b7] font-semibold leading-tight">
                          <span>
                            {formatMinutesToTime(dragStartM)}–{formatMinutesToTime(dragEndM)}
                          </span>
                          <span className="px-1 py-0.5 rounded bg-[#5ea881]/25 text-[9.5px] font-sans">
                            {formatDurationKorean(dragEndM - dragStartM)}
                          </span>
                        </div>
                        <div className="text-[10.5px] font-medium text-white/90 truncate">
                          마우스를 놓아 일정 등록
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Layer 2: Connected Event Blocks */}
            <div className="absolute inset-0 z-10 pointer-events-none">
              {layoutItems.map((item) => {
                const group = item.group;
                const tag = getTagData(group.tag);
                const isBeingResized = item.isLive;
                const displayStart = isBeingResized
                  ? formatMinutesToTime(item.startM)
                  : group.start;
                const displayEnd = isBeingResized
                  ? formatMinutesToTime(item.endM)
                  : group.end;

                return (
                  <div
                    key={group.id}
                    onClick={(e) => onItemClick(e, group)}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                    }}
                    style={{
                      top: `${item.top + 1}px`,
                      height: `${Math.max(20, item.height - 2)}px`,
                      left: `calc(${item.leftPercent}% + 3px)`,
                      width: `calc(${item.widthPercent}% - 6px)`,
                      borderLeft: `3.5px solid ${tag.dot}`,
                      backgroundColor: hexToRgba(tag.dot, 22),
                      borderColor: hexToRgba(tag.dot, 40),
                    }}
                    className={`absolute rounded-lg px-2 py-1.5 flex flex-col justify-between text-left transition-all border cursor-pointer pointer-events-auto overflow-hidden group/item select-none hover:brightness-110 hover:shadow-md ${
                      isBeingResized
                        ? 'ring-2 ring-[#71cf9d] shadow-2xl z-30 brightness-110'
                        : 'shadow-sm'
                    }`}
                    title={`${group.title} (${displayStart} ~ ${displayEnd})\n클릭: 수정 / 상·하·좌·우 모서리 드래그: 시간 및 요일 범위 조절`}
                  >
                    {/* Top Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'top')}
                      className="absolute top-0 left-0 right-0 h-2 cursor-n-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="드래그하여 시작 시간 조절"
                    >
                      <div className="w-7 h-0.5 rounded-full bg-white/50 hover:bg-white transition-colors" />
                    </div>

                    {/* Left Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'left')}
                      className="absolute left-0 top-0 bottom-0 w-2.5 cursor-w-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="좌측 드래그로 시작 요일 변경"
                    >
                      <div className="w-0.5 h-4 rounded-full bg-white/50 hover:bg-[#71cf9d] transition-colors" />
                    </div>

                    <div className="min-w-0 pointer-events-none">
                      <div className="flex items-center justify-between gap-1 font-mono tabular-nums text-[10px] leading-tight">
                        <span className="truncate font-semibold" style={{ color: tag.dot }}>
                          {displayStart}–{displayEnd}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteGroup(group.itemIds);
                          }}
                          className="w-4 h-4 rounded-md flex items-center justify-center text-zinc-300/80 hover:text-rose-300 hover:bg-rose-500/25 opacity-0 group-hover/item:opacity-100 transition-all flex-shrink-0 pointer-events-auto cursor-pointer"
                          title="일정 빠른 삭제"
                          aria-label="일정 삭제"
                        >
                          <X className="w-3 h-3 stroke-[2.4]" />
                        </button>
                      </div>

                      <div className="font-semibold text-zinc-100 truncate text-[12px] mt-0.5 leading-snug">
                        {group.title}
                      </div>
                    </div>

                    {group.note && item.height >= 50 && (
                      <div className="text-[10.5px] text-zinc-300/70 truncate mt-auto pt-0.5 pointer-events-none">
                        {group.note}
                      </div>
                    )}

                    {/* Right Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'right')}
                      className="absolute right-0 top-0 bottom-0 w-2.5 cursor-e-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="우측 드래그로 요일 확장/축소"
                    >
                      <div className="w-0.5 h-4 rounded-full bg-white/50 hover:bg-[#71cf9d] transition-colors" />
                    </div>

                    {/* Bottom Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'bottom')}
                      className="absolute bottom-0 left-0 right-0 h-2.5 cursor-s-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="드래그하여 종료 시간 조절"
                    >
                      <div className="w-7 h-1 rounded-full bg-white/45 hover:bg-[#71cf9d] transition-colors" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
