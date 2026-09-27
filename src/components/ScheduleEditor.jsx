import React, { useState, useEffect, useRef } from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS, DEFAULT_SCHEDULE_DATA } from '../constants/defaults';
import { ScheduleModal } from './ScheduleModal';
import { Plus, Trash2, Clock, Sparkles, X, MoveVertical } from 'lucide-react';

const HOUR_HEIGHT = 58; // pixels per hour row in the timetable

const parseTimeToMinutes = (timeStr, fallback = 0) => {
  if (!timeStr || typeof timeStr !== 'string') return fallback;
  const [h, m] = timeStr.split(':').map(Number);
  const hour = isNaN(h) ? 0 : h;
  const minute = isNaN(m) ? 0 : m;
  return hour * 60 + minute;
};

const formatMinutesToTime = (totalMinutes) => {
  const clamped = Math.max(0, Math.min(24 * 60, totalMinutes));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

// Layout day events with time-proportional top/height and side-by-side clustering for overlaps
const layoutDayEvents = (events, startHour, endHour, hourHeight, liveResizing = null) => {
  if (!events || events.length === 0) return [];

  const minBoundary = startHour * 60;
  const maxBoundary = endHour * 60;

  const parsed = events
    .map((event) => {
      // If currently live-resizing this event, use the live start & end minutes
      const isLive = liveResizing && liveResizing.id === event.id;
      const startM = isLive
        ? liveResizing.currentStartM
        : parseTimeToMinutes(event.start, startHour * 60);
      const rawEndM = isLive
        ? liveResizing.currentEndM
        : parseTimeToMinutes(event.end, (startHour + 1) * 60);
      const endM = Math.max(startM + 15, rawEndM);

      return {
        event,
        startM,
        endM,
        duration: endM - startM,
        isLive,
      };
    })
    .filter((item) => item.endM > minBoundary && item.startM < maxBoundary);

  if (parsed.length === 0) return [];

  parsed.sort((a, b) => a.startM - b.startM || b.duration - a.duration);

  // Group into overlapping clusters
  const clusters = [];
  let currentCluster = [];
  let clusterEnd = -1;

  parsed.forEach((item) => {
    if (currentCluster.length === 0) {
      currentCluster.push(item);
      clusterEnd = item.endM;
    } else if (item.startM < clusterEnd) {
      currentCluster.push(item);
      clusterEnd = Math.max(clusterEnd, item.endM);
    } else {
      clusters.push(currentCluster);
      currentCluster = [item];
      clusterEnd = item.endM;
    }
  });
  if (currentCluster.length > 0) {
    clusters.push(currentCluster);
  }

  const result = [];

  clusters.forEach((cluster) => {
    const colEnds = [];

    cluster.forEach((item) => {
      let colIdx = -1;
      for (let i = 0; i < colEnds.length; i++) {
        if (colEnds[i] <= item.startM) {
          colIdx = i;
          colEnds[i] = item.endM;
          break;
        }
      }
      if (colIdx === -1) {
        colIdx = colEnds.length;
        colEnds.push(item.endM);
      }
      item.colIdx = colIdx;
    });

    const totalCols = Math.max(1, colEnds.length);

    cluster.forEach((item) => {
      const clampedStart = Math.max(minBoundary, item.startM);
      const clampedEnd = Math.min(maxBoundary, item.endM);

      const top = ((clampedStart - minBoundary) / 60) * hourHeight;
      const height = Math.max(26, ((clampedEnd - clampedStart) / 60) * hourHeight - 3);

      const widthPercent = 100 / totalCols;
      const leftPercent = item.colIdx * widthPercent;

      result.push({
        event: item.event,
        startM: item.startM,
        endM: item.endM,
        isLive: item.isLive,
        top,
        height,
        left: `${leftPercent}%`,
        width: `calc(${widthPercent}% - 4px)`,
      });
    });
  });

  return result;
};

export const ScheduleEditor = ({
  scheduleData,
  setScheduleData,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalDay, setModalDay] = useState('mon');
  const [modalHour, setModalHour] = useState(9);
  const [modalStart, setModalStart] = useState('09:00');
  const [modalEnd, setModalEnd] = useState('10:00');

  // Mouse drag-resize state for existing events
  const [resizing, setResizing] = useState(null);
  // resizing: { id, edge: 'bottom' | 'top', initialY, initialStartM, initialEndM, currentStartM, currentEndM }

  // Mouse drag-to-create state on empty space
  const [creatingDrag, setCreatingDrag] = useState(null);
  // creatingDrag: { dayKey, startY, startM, currentM, isDragging, columnRect }

  const tableBodyRef = useRef(null);

  const startHour = Math.min(Math.max(0, scheduleData.startHour ?? 9), 23);
  const endHour = Math.min(Math.max(startHour + 1, scheduleData.endHour ?? 22), 24);

  const hours = [];
  for (let h = startHour; h < endHour; h++) {
    hours.push(h);
  }

  const totalHeight = (endHour - startHour) * HOUR_HEIGHT;

  // Handle live resizing listeners
  useEffect(() => {
    if (!resizing) return;

    const handleMouseMove = (e) => {
      const deltaY = e.clientY - resizing.initialY;
      // Snap to 15-minute intervals
      const deltaMinutes = Math.round((deltaY / HOUR_HEIGHT) * 60 / 15) * 15;

      if (resizing.edge === 'bottom') {
        const newEndM = Math.min(
          24 * 60,
          Math.max(resizing.initialStartM + 15, resizing.initialEndM + deltaMinutes)
        );
        setResizing((prev) => (prev ? { ...prev, currentEndM: newEndM } : null));
      } else if (resizing.edge === 'top') {
        const newStartM = Math.max(
          0,
          Math.min(resizing.initialEndM - 15, resizing.initialStartM + deltaMinutes)
        );
        setResizing((prev) => (prev ? { ...prev, currentStartM: newStartM } : null));
      }
    };

    const handleMouseUp = () => {
      if (resizing) {
        const newStart = formatMinutesToTime(resizing.currentStartM);
        const newEnd = formatMinutesToTime(resizing.currentEndM);

        setScheduleData((prev) => ({
          ...prev,
          items: (prev.items || []).map((item) =>
            item.id === resizing.id
              ? { ...item, start: newStart, end: newEnd }
              : item
          ),
        }));
      }
      setResizing(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizing, setScheduleData]);

  // Handle drag-to-create on empty column space
  useEffect(() => {
    if (!creatingDrag) return;

    const handleMouseMove = (e) => {
      const deltaY = e.clientY - creatingDrag.startY;
      const isDrag = Math.abs(deltaY) > 8;

      const currentRelY = e.clientY - creatingDrag.columnRect.top;
      const currentMinRaw = startHour * 60 + (currentRelY / HOUR_HEIGHT) * 60;
      const snapped = Math.round(currentMinRaw / 15) * 15;
      const newEndM = Math.min(24 * 60, Math.max(creatingDrag.startM + 15, snapped));

      setCreatingDrag((prev) =>
        prev ? { ...prev, currentM: newEndM, isDragging: isDrag } : null
      );
    };

    const handleMouseUp = () => {
      if (!creatingDrag) return;

      if (!creatingDrag.isDragging) {
        // Simple click without dragging
        const clickedHour = Math.floor(creatingDrag.startM / 60);
        const sTime = formatMinutesToTime(creatingDrag.startM);
        const eTime = formatMinutesToTime(Math.min(24 * 60, creatingDrag.startM + 60));

        setSelectedItem(null);
        setModalDay(creatingDrag.dayKey);
        setModalHour(clickedHour);
        setModalStart(sTime);
        setModalEnd(eTime);
        setModalOpen(true);
      } else {
        // Dragged range
        const sM = Math.min(creatingDrag.startM, creatingDrag.currentM);
        const eM = Math.max(sM + 15, Math.max(creatingDrag.startM, creatingDrag.currentM));

        setSelectedItem(null);
        setModalDay(creatingDrag.dayKey);
        setModalHour(Math.floor(sM / 60));
        setModalStart(formatMinutesToTime(sM));
        setModalEnd(formatMinutesToTime(eM));
        setModalOpen(true);
      }

      setCreatingDrag(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [creatingDrag, startHour]);

  const handleResizeMouseDown = (e, event, edge) => {
    e.preventDefault();
    e.stopPropagation();

    const startM = parseTimeToMinutes(event.start, startHour * 60);
    const endM = parseTimeToMinutes(event.end, (startHour + 1) * 60);

    setResizing({
      id: event.id,
      edge,
      initialY: e.clientY,
      initialStartM: startM,
      initialEndM: endM,
      currentStartM: startM,
      currentEndM: endM,
    });
  };

  const handleColumnMouseDown = (e, dayKey) => {
    if (e.button !== 0) return; // Only primary mouse button

    const rect = e.currentTarget.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const clickHourFloat = relativeY / HOUR_HEIGHT;
    // Snap click to 30-min start
    const clickMinutes = Math.min(
      23 * 60 + 30,
      Math.max(
        startHour * 60,
        startHour * 60 + Math.floor(clickHourFloat * 2) * 30
      )
    );

    setCreatingDrag({
      dayKey,
      startY: e.clientY,
      columnRect: rect,
      startM: clickMinutes,
      currentM: Math.min(24 * 60, clickMinutes + 60),
      isDragging: false,
    });
  };

  const handleItemClick = (e, item) => {
    e.stopPropagation();
    if (resizing) return;
    setSelectedItem(item);
    setModalDay(item.day || 'mon');
    setModalStart(item.start || '09:00');
    setModalEnd(item.end || '10:00');
    setModalOpen(true);
  };

  const handleSaveItem = (itemOrItems) => {
    const list = Array.isArray(itemOrItems) ? itemOrItems : [itemOrItems];
    let newItems = [...(scheduleData.items || [])];

    list.forEach((item) => {
      const existingIndex = newItems.findIndex((i) => i.id === item.id);
      if (existingIndex >= 0) {
        newItems[existingIndex] = item;
      } else {
        newItems.push(item);
      }
    });

    setScheduleData({
      ...scheduleData,
      items: newItems,
    });
  };

  const handleDeleteItem = (itemId) => {
    setScheduleData({
      ...scheduleData,
      items: (scheduleData.items || []).filter((i) => i.id !== itemId),
    });
  };

  const handleLoadSample = () => {
    setScheduleData(DEFAULT_SCHEDULE_DATA);
  };

  const handleClearAll = () => {
    if (window.confirm('등록된 모든 일정을 삭제하시겠습니까?')) {
      setScheduleData({
        ...scheduleData,
        items: [],
      });
    }
  };

  const handleStartHourChange = (newStart) => {
    const val = parseInt(newStart, 10);
    if (val < endHour) {
      setScheduleData({ ...scheduleData, startHour: val });
    }
  };

  const handleEndHourChange = (newEnd) => {
    const val = parseInt(newEnd, 10);
    if (val > startHour) {
      setScheduleData({ ...scheduleData, endHour: val });
    }
  };

  const getTagData = (tagId) => {
    return COLOR_TAGS.find((t) => t.id === tagId) || COLOR_TAGS[0];
  };

  return (
    <div
      className={`flex-1 flex flex-col h-full bg-[#18191e] overflow-hidden select-none ${
        resizing ? 'cursor-ns-resize' : ''
      }`}
    >
      {/* Action Toolbar */}
      <div className="px-5 py-3 border-b border-[#282a35] bg-[#141519] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedItem(null);
              setModalDay('mon');
              setModalHour(10);
              setModalStart('10:00');
              setModalEnd('11:00');
              setModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#dadde6] hover:bg-[#eff1f6] text-[#141519] text-xs font-semibold shadow-sm transition-all active:scale-[0.98]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>일정 추가</span>
          </button>

          <button
            onClick={handleLoadSample}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#8e92a2] hover:text-[#dadde6] hover:bg-[#1c1d24] text-xs transition-colors border border-[#292b36]"
            title="기본 샘플 데이터 불러오기"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8e92a2]" />
            <span>샘플 불러오기</span>
          </button>

          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#7d8191] hover:text-[#c2c5d2] hover:bg-[#1c1d24] text-xs transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>비우기</span>
          </button>
        </div>

        {/* Time Range Selector (0시~24시 지원) */}
        <div className="flex items-center gap-2 text-xs text-[#8e92a2] font-mono">
          <Clock className="w-3.5 h-3.5 text-[#6e7281]" />
          <span className="text-[#6e7281]">시간:</span>
          <select
            value={startHour}
            onChange={(e) => handleStartHourChange(e.target.value)}
            className="bg-[#1b1c22] border border-[#292b36] rounded px-2 py-1 text-[#dadde6] text-xs focus:outline-none"
          >
            {Array.from({ length: 24 }, (_, i) => i).map((h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>
          <span className="text-[#525666]">~</span>
          <select
            value={endHour}
            onChange={(e) => handleEndHourChange(e.target.value)}
            className="bg-[#1b1c22] border border-[#292b36] rounded px-2 py-1 text-[#dadde6] text-xs focus:outline-none"
          >
            {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>

          {/* Quick Range Presets */}
          <div className="flex items-center gap-1 font-sans">
            <button
              type="button"
              onClick={() => setScheduleData({ ...scheduleData, startHour: 0, endHour: 24 })}
              className={`px-1.5 py-0.5 rounded text-[10px] border transition-colors ${
                startHour === 0 && endHour === 24
                  ? 'bg-[#282a35] border-[#5ea881] text-[#71cf9d]'
                  : 'bg-[#1b1c22] border-[#292b36] text-[#7d8191] hover:text-[#dadde6]'
              }`}
              title="00:00 ~ 24:00 (하루 전체)"
            >
              24시간
            </button>
            <button
              type="button"
              onClick={() => setScheduleData({ ...scheduleData, startHour: 9, endHour: 22 })}
              className={`px-1.5 py-0.5 rounded text-[10px] border transition-colors ${
                startHour === 9 && endHour === 22
                  ? 'bg-[#282a35] border-[#5ea881] text-[#71cf9d]'
                  : 'bg-[#1b1c22] border-[#292b36] text-[#7d8191] hover:text-[#dadde6]'
              }`}
              title="09:00 ~ 22:00 (기본 주간)"
            >
              주간
            </button>
          </div>

          <span className="text-[#3b3e4c] ml-1">|</span>
          <span className="text-[#6e7281] ml-1">총 {(scheduleData.items || []).length}개</span>
        </div>
      </div>

      {/* Interactive Timetable Grid (마우스 드래그로 일정 추가 및 모서리 드래그로 늘리기/줄이기) */}
      <div className="flex-1 overflow-auto p-5">
        <div className="min-w-[800px] bg-[#1a1b22] border border-[#272936] rounded-lg overflow-hidden shadow-sm">
          {/* Day Header Row */}
          <div className="grid grid-cols-[68px_repeat(7,1fr)] bg-[#1f212a] border-b border-[#272936] text-xs sticky top-0 z-20">
            <div className="p-2.5 text-center text-[#7d8191] border-r border-[#272936] font-mono text-[11px]">
              시간
            </div>
            {DAYS_OF_WEEK.map((d) => (
              <div
                key={d.key}
                className="p-2.5 text-center border-r last:border-r-0 border-[#272936]"
              >
                <div className="text-[10px] text-[#7d8191] uppercase tracking-wider font-medium">
                  {d.en}
                </div>
                <div className="text-xs font-semibold text-[#dadde6] mt-0.5">{d.label}</div>
              </div>
            ))}
          </div>

          {/* Timetable Body (Continuous time canvas with proportional item blocks) */}
          <div
            ref={tableBodyRef}
            className="grid grid-cols-[68px_repeat(7,1fr)] relative"
            style={{ height: `${totalHeight}px` }}
          >
            {/* Time Axis Column */}
            <div className="border-r border-[#272936] bg-[#191a21] flex flex-col h-full z-10 select-none">
              {hours.map((hour) => (
                <div
                  key={hour}
                  style={{ height: `${HOUR_HEIGHT}px` }}
                  className="p-1.5 text-center text-[11px] text-[#7d8191] font-mono border-b border-[#272936] flex items-start justify-center pt-2"
                >
                  {String(hour).padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {/* 7 Days Columns with Continuous Absolute Event Canvas */}
            {DAYS_OF_WEEK.map((d) => {
              const dayRawEvents = (scheduleData.items || []).filter(
                (item) => item.day === d.key
              );
              const layoutItems = layoutDayEvents(
                dayRawEvents,
                startHour,
                endHour,
                HOUR_HEIGHT,
                resizing
              );

              return (
                <div
                  key={d.key}
                  onMouseDown={(e) => handleColumnMouseDown(e, d.key)}
                  className="relative h-full border-r last:border-r-0 border-[#272936] cursor-crosshair"
                  title="클릭하거나 드래그하여 일정 추가"
                >
                  {/* Background Hour Rows for Guides */}
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      style={{ height: `${HOUR_HEIGHT}px` }}
                      className="border-b border-[#232530] hover:bg-[#232532]/40 transition-colors pointer-events-none"
                    />
                  ))}

                  {/* Drag-to-Create Ghost Box */}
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

                  {/* Proportional Event Blocks */}
                  {layoutItems.map((item) => {
                    const event = item.event;
                    const tag = getTagData(event.tag);
                    const isBeingResized = item.isLive;
                    const displayStart = isBeingResized
                      ? formatMinutesToTime(item.startM)
                      : event.start;
                    const displayEnd = isBeingResized
                      ? formatMinutesToTime(item.endM)
                      : event.end;

                    return (
                      <div
                        key={event.id}
                        onClick={(e) => handleItemClick(e, event)}
                        style={{
                          top: `${item.top}px`,
                          height: `${item.height}px`,
                          left: item.left,
                          width: item.width,
                          borderLeft: `3.5px solid ${tag.dot}`,
                        }}
                        className={`absolute rounded bg-[#242633] hover:bg-[#2b2e3e] border border-[#353849] hover:border-[#4c5067] p-1.5 flex flex-col justify-between text-left transition-shadow shadow-sm cursor-pointer z-10 overflow-hidden group/item select-none ${
                          isBeingResized ? 'ring-2 ring-[#5ea881] shadow-xl z-30' : ''
                        }`}
                        title={`${event.title} (${displayStart} ~ ${displayEnd})\n클릭: 수정 / 하단 모서리 드래그: 시간 늘리기/줄이기`}
                      >
                        {/* Top Resize Handle (시작 시간 조절) */}
                        <div
                          onMouseDown={(e) => handleResizeMouseDown(e, event, 'top')}
                          className="absolute top-0 left-0 right-0 h-2 cursor-n-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                          title="마우스로 드래그하여 일정 시작 시간 늘리기/줄이기"
                        >
                          <div className="w-6 h-0.5 rounded-full bg-white/40 hover:bg-white/90 transition-colors" />
                        </div>

                        <div className="min-w-0 pointer-events-none">
                          {/* Event Header: Time + Quick X Delete Button */}
                          <div className="flex items-center justify-between font-mono text-[#8e92a2] text-[10px] leading-tight">
                            <span className="truncate">
                              {displayStart}~{displayEnd}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteItem(event.id);
                              }}
                              className="w-4 h-4 rounded flex items-center justify-center text-[#7d8191] hover:text-rose-400 hover:bg-rose-500/20 transition-all flex-shrink-0 ml-1 pointer-events-auto"
                              title="일정 빠른 삭제 (X)"
                            >
                              <X className="w-3 h-3 stroke-[2.5]" />
                            </button>
                          </div>

                          {/* Event Title */}
                          <div className="font-semibold text-[#dadde6] truncate text-xs mt-0.5 leading-snug">
                            {event.title}
                          </div>
                        </div>

                        {/* Note (if sufficient block height) */}
                        {event.note && item.height >= 46 && (
                          <div className="text-[10px] text-[#7d8191] truncate opacity-90 mt-auto pt-0.5 pointer-events-none">
                            {event.note}
                          </div>
                        )}

                        {/* Bottom Resize Handle (종료 시간 늘리기/줄이기) */}
                        <div
                          onMouseDown={(e) => handleResizeMouseDown(e, event, 'bottom')}
                          className="absolute bottom-0 left-0 right-0 h-3 cursor-s-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                          title="마우스로 드래그하여 일정 종료 시간 늘리기/줄이기"
                        >
                          <div className="w-8 h-1 rounded-full bg-white/40 hover:bg-[#5ea881] transition-colors shadow-xs" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Schedule Edit/Create Modal */}
      <ScheduleModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveItem}
        onDelete={handleDeleteItem}
        initialData={selectedItem}
        defaultDay={modalDay}
        defaultHour={modalHour}
        defaultStart={modalStart}
        defaultEnd={modalEnd}
      />
    </div>
  );
};
