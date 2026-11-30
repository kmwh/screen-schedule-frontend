import React from 'react';
import { X } from 'lucide-react';
import { getTagData } from '@/shared/constants/colors';
import { hexToRgba } from '@/shared/utils/colorUtils';
import { DAYS_OF_WEEK, HOUR_HEIGHT } from '../constants';
import { formatMinutesToTime } from '../utils/scheduleLayout';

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
  return (
    <div className="flex-1 overflow-auto p-5">
      <div className="min-w-[800px] bg-[#111215] border border-white/[0.06] rounded-xl overflow-hidden shadow-xs">
        {/* Day Header Row */}
        <div className="grid grid-cols-[68px_repeat(7,1fr)] bg-[#141519] border-b border-white/[0.06] text-xs sticky top-0 z-20">
          <div className="p-2.5 text-center text-zinc-500 border-r border-white/[0.06] font-mono text-[11px]">
            시간
          </div>
          {DAYS_OF_WEEK.map((d) => (
            <div
              key={d.key}
              className="p-2.5 text-center border-r last:border-r-0 border-white/[0.06]"
            >
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">
                {d.en}
              </div>
              <div className="text-xs font-semibold text-zinc-200 mt-0.5">{d.label}</div>
            </div>
          ))}
        </div>

        {/* Timetable Body */}
        <div
          className="grid grid-cols-[68px_1fr] relative"
          style={{ height: `${totalHeight}px` }}
        >
          {/* Time Axis Column */}
          <div className="border-r border-white/[0.06] bg-[#0e0f12]/60 flex flex-col h-full z-10 select-none">
            {hours.map((hour) => (
              <div
                key={hour}
                style={{ height: `${HOUR_HEIGHT}px` }}
                className="p-1.5 text-center text-[11px] text-zinc-500 font-mono border-b border-white/[0.04] flex items-start justify-center pt-2"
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
            {/* Layer 1: Background Columns & Drag-to-Create */}
            <div className="grid grid-cols-7 h-full w-full absolute inset-0 z-0">
              {DAYS_OF_WEEK.map((d) => (
                <div
                  key={d.key}
                  onMouseDown={(e) => onColumnMouseDown(e, d.key)}
                  className="relative h-full border-r last:border-r-0 border-white/[0.06] cursor-crosshair"
                  title={`${d.label}: 클릭하거나 드래그하여 일정 추가`}
                >
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      style={{ height: `${HOUR_HEIGHT}px` }}
                      className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors pointer-events-none"
                    />
                  ))}

                  {creatingDrag && creatingDrag.dayKey === d.key && creatingDrag.isDragging && (
                    <div
                      style={{
                        top: `${((Math.min(creatingDrag.startM, creatingDrag.currentM) - startHour * 60) / 60) * HOUR_HEIGHT}px`,
                        height: `${(Math.abs(creatingDrag.currentM - creatingDrag.startM) / 60) * HOUR_HEIGHT}px`,
                        left: '2px',
                        right: '2px',
                      }}
                      className="absolute rounded bg-[#5ea881]/25 border-2 border-dashed border-[#5ea881] z-30 pointer-events-none p-1.5 flex flex-col justify-between shadow-lg"
                    >
                      <div className="text-[10px] font-mono text-[#71cf9d] font-semibold leading-tight">
                        {formatMinutesToTime(Math.min(creatingDrag.startM, creatingDrag.currentM))} ~{' '}
                        {formatMinutesToTime(Math.max(creatingDrag.startM, creatingDrag.currentM))}
                      </div>
                      <div className="text-[11px] font-semibold text-white truncate">
                        새 일정 (마우스 놓으면 등록)
                      </div>
                    </div>
                  )}
                </div>
              ))}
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
                      top: `${item.top}px`,
                      height: `${item.height}px`,
                      left: `calc(${item.leftPercent}% + 2px)`,
                      width: `calc(${item.widthPercent}% - 4px)`,
                      borderLeft: `4px solid ${tag.dot}`,
                      backgroundColor: hexToRgba(tag.dot, 28),
                      borderColor: hexToRgba(tag.dot, 48),
                    }}
                    className={`absolute rounded p-1.5 flex flex-col justify-between text-left transition-all border shadow-xs cursor-pointer pointer-events-auto overflow-hidden group/item select-none hover:brightness-110 ${
                      isBeingResized ? 'ring-2 ring-[#5ea881] shadow-2xl z-30' : ''
                    }`}
                    title={`${group.title} (${displayStart} ~ ${displayEnd})\n클릭: 수정 / 모서리 드래그: 시간 및 요일 범위 조절`}
                  >
                    {/* Top Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'top')}
                      className="absolute top-0 left-0 right-0 h-2 cursor-n-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="마우스로 드래그하여 일정 시작 시간 조절"
                    >
                      <div className="w-8 h-0.5 rounded-full bg-white/40 hover:bg-white/90 transition-colors" />
                    </div>

                    {/* Left Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'left')}
                      className="absolute left-0 top-0 bottom-0 w-2.5 cursor-w-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="좌측으로 드래그하여 시작 요일 변경"
                    >
                      <div className="w-1 h-5 rounded-full bg-white/40 hover:bg-[#5ea881] transition-colors shadow-xs" />
                    </div>

                    <div className="min-w-0 pointer-events-none px-1">
                      <div className="flex items-center justify-between font-mono text-[10px] leading-tight">
                        <span className="truncate font-semibold" style={{ color: tag.dot }}>
                          {displayStart}~{displayEnd}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteGroup(group.itemIds);
                          }}
                          className="w-4 h-4 rounded flex items-center justify-center text-zinc-400 hover:text-rose-400 hover:bg-rose-500/20 transition-all flex-shrink-0 ml-1 pointer-events-auto"
                          title="일정 빠른 삭제 (X)"
                        >
                          <X className="w-3 h-3 stroke-[2.5]" />
                        </button>
                      </div>

                      <div className="font-semibold text-zinc-100 truncate text-xs mt-0.5 leading-snug">
                        {group.title}
                      </div>
                    </div>

                    {group.note && item.height >= 46 && (
                      <div className="text-[10px] text-[#7d8191] truncate opacity-90 mt-auto pt-0.5 px-1 pointer-events-none">
                        {group.note}
                      </div>
                    )}

                    {/* Right Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'right')}
                      className="absolute right-0 top-0 bottom-0 w-2.5 cursor-e-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="우측으로 드래그하여 요일 확장/축소"
                    >
                      <div className="w-1 h-5 rounded-full bg-white/40 hover:bg-[#5ea881] transition-colors shadow-xs" />
                    </div>

                    {/* Bottom Resize Handle */}
                    <div
                      onMouseDown={(e) => onResizeMouseDown(e, group, 'bottom')}
                      className="absolute bottom-0 left-0 right-0 h-3 cursor-s-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                      title="마우스로 드래그하여 일정 종료 시간 늘리기/줄이기"
                    >
                      <div className="w-8 h-1 rounded-full bg-white/40 hover:bg-[#5ea881] transition-colors shadow-xs" />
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
