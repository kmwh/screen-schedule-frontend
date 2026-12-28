import { useState, useEffect, useRef } from 'react';
import { HOUR_HEIGHT } from '../constants';
import {
  DAY_INDEX,
  INDEX_TO_DAY,
  parseTimeToMinutes,
  formatMinutesToTime,
} from '../utils/scheduleLayout';

function getItemDays(item) {
  return Array.isArray(item.days) && item.days.length > 0 ? item.days : [item.day];
}

/**
 * Encapsulates 4-way mouse drag-resize ('top' | 'bottom' | 'left' | 'right')
 * and empty-space drag-to-create interactions on the weekly timetable grid.
 */
export function useScheduleInteractions({
  activeItems,
  startHour,
  endHour = 24,
  layoutItemsRef,
  gridContainerRef,
  updateActiveSchedule,
  onOpenNewModal,
  onOpenEditModal,
}) {
  const [resizing, setResizing] = useState(null);
  const [creatingDrag, setCreatingDrag] = useState(null);

  const isActualDragRef = useRef(false);
  const justFinishedDraggingRef = useRef(false);
  const dragCooldownTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (dragCooldownTimerRef.current) clearTimeout(dragCooldownTimerRef.current);
    };
  }, []);

  // Live 4-direction resizing
  useEffect(() => {
    if (!resizing) return;

    const handleMouseMove = (e) => {
      const deltaX = e.clientX - resizing.initialX;
      const deltaY = e.clientY - resizing.initialY;

      if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
        isActualDragRef.current = true;
      }

      if (resizing.direction === 'bottom') {
        const deltaMinutes = Math.round(((deltaY / HOUR_HEIGHT) * 60) / 15) * 15;
        const newEndM = Math.min(
          resizing.maxAllowedEndM ?? 24 * 60,
          Math.max(resizing.initialStartM + 15, resizing.initialEndM + deltaMinutes)
        );
        setResizing((prev) => (prev ? { ...prev, currentEndM: newEndM } : null));
      } else if (resizing.direction === 'top') {
        const deltaMinutes = Math.round(((deltaY / HOUR_HEIGHT) * 60) / 15) * 15;
        const newStartM = Math.max(
          resizing.minAllowedStartM ?? 0,
          Math.min(resizing.initialEndM - 15, resizing.initialStartM + deltaMinutes)
        );
        setResizing((prev) => (prev ? { ...prev, currentStartM: newStartM } : null));
      } else if (resizing.direction === 'right' && resizing.gridRect) {
        const colWidth = resizing.gridRect.width / 7;
        const mouseColIdx = Math.floor((e.clientX - resizing.gridRect.left) / colWidth);
        const targetDay = Math.min(6, Math.max(resizing.initialStartDayIdx, mouseColIdx));

        let canExpand = true;
        const otherItems = activeItems.filter(
          (item) => !(resizing.group.itemIds || [resizing.group.id]).includes(item.id)
        );
        for (let d = resizing.initialStartDayIdx; d <= targetDay; d++) {
          const dKey = INDEX_TO_DAY[d];
          const collision = otherItems.some((other) => {
            if (!getItemDays(other).includes(dKey)) return false;
            const oStart = parseTimeToMinutes(other.start);
            const oEnd = parseTimeToMinutes(other.end);
            return resizing.currentStartM < oEnd && resizing.currentEndM > oStart;
          });
          if (collision) {
            canExpand = false;
            break;
          }
        }
        if (canExpand) {
          setResizing((prev) => (prev ? { ...prev, currentEndDayIdx: targetDay } : null));
        }
      } else if (resizing.direction === 'left' && resizing.gridRect) {
        const colWidth = resizing.gridRect.width / 7;
        const mouseColIdx = Math.floor((e.clientX - resizing.gridRect.left) / colWidth);
        const targetDay = Math.max(0, Math.min(resizing.initialEndDayIdx, mouseColIdx));

        let canExpand = true;
        const otherItems = activeItems.filter(
          (item) => !(resizing.group.itemIds || [resizing.group.id]).includes(item.id)
        );
        for (let d = targetDay; d <= resizing.initialEndDayIdx; d++) {
          const dKey = INDEX_TO_DAY[d];
          const collision = otherItems.some((other) => {
            if (!getItemDays(other).includes(dKey)) return false;
            const oStart = parseTimeToMinutes(other.start);
            const oEnd = parseTimeToMinutes(other.end);
            return resizing.currentStartM < oEnd && resizing.currentEndM > oStart;
          });
          if (collision) {
            canExpand = false;
            break;
          }
        }
        if (canExpand) {
          setResizing((prev) => (prev ? { ...prev, currentStartDayIdx: targetDay } : null));
        }
      }
    };

    const handleMouseUp = () => {
      if (isActualDragRef.current && resizing) {
        justFinishedDraggingRef.current = true;
        if (dragCooldownTimerRef.current) clearTimeout(dragCooldownTimerRef.current);
        dragCooldownTimerRef.current = setTimeout(() => {
          justFinishedDraggingRef.current = false;
        }, 250);

        const newStart = formatMinutesToTime(resizing.currentStartM);
        const newEnd = formatMinutesToTime(resizing.currentEndM);
        const startDay = Math.min(resizing.currentStartDayIdx, resizing.currentEndDayIdx);
        const endDay = Math.max(resizing.currentStartDayIdx, resizing.currentEndDayIdx);

        const targetDays = [];
        for (let i = startDay; i <= endDay; i++) {
          targetDays.push(INDEX_TO_DAY[i]);
        }

        updateActiveSchedule((cur) => {
          const oldItems = cur.items || [];
          const originalIds = resizing.group.itemIds || [resizing.group.id];
          const filtered = oldItems.filter((item) => !originalIds.includes(item.id));

          const replacementItems = targetDays.map((dKey, idx) => ({
            id:
              originalIds[idx] ||
              `sch-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
            day: dKey,
            title: resizing.group.title,
            start: newStart,
            end: newEnd,
            tag: resizing.group.tag,
            note: resizing.group.note,
          }));

          return { items: [...filtered, ...replacementItems] };
        });
      }

      setResizing(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizing, activeItems, updateActiveSchedule]);

  // Drag-to-create on empty grid columns
  useEffect(() => {
    if (!creatingDrag) return;

    const handleMouseMove = (e) => {
      const deltaY = e.clientY - creatingDrag.startY;
      const isDrag = Math.abs(deltaY) > 8;

      const currentRelY = e.clientY - creatingDrag.columnRect.top;
      const currentMinRaw = startHour * 60 + (currentRelY / HOUR_HEIGHT) * 60;
      const snapped = Math.round(currentMinRaw / 15) * 15;
      const maxLimit = creatingDrag.maxM || 24 * 60;
      const newEndM = Math.min(maxLimit, Math.max(creatingDrag.startM + 15, snapped));

      setCreatingDrag((prev) =>
        prev ? { ...prev, currentM: newEndM, isDragging: isDrag } : null
      );
    };

    const handleMouseUp = () => {
      if (!creatingDrag) return;

      if (!creatingDrag.isDragging) {
        onOpenNewModal({
          dayKey: creatingDrag.dayKey,
          hour: Math.floor(creatingDrag.startM / 60),
          start: formatMinutesToTime(creatingDrag.startM),
          end: formatMinutesToTime(creatingDrag.currentM),
        });
      } else {
        const sM = Math.min(creatingDrag.startM, creatingDrag.currentM);
        const eM = Math.max(sM + 15, Math.max(creatingDrag.startM, creatingDrag.currentM));
        onOpenNewModal({
          dayKey: creatingDrag.dayKey,
          hour: Math.floor(sM / 60),
          start: formatMinutesToTime(sM),
          end: formatMinutesToTime(eM),
        });
      }

      setCreatingDrag(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [creatingDrag, startHour, onOpenNewModal]);

  const handleResizeMouseDown = (e, group, direction) => {
    e.preventDefault();
    e.stopPropagation();

    isActualDragRef.current = false;
    justFinishedDraggingRef.current = false;

    const startM = parseTimeToMinutes(group.start, startHour * 60);
    const endM = parseTimeToMinutes(group.end, (startHour + 1) * 60);

    const gridEl = gridContainerRef.current;
    const gridRect = gridEl ? gridEl.getBoundingClientRect() : null;

    const startDay = group.startDayIdx;
    const endDay = group.endDayIdx;
    const otherItems = activeItems.filter(
      (item) => !(group.itemIds || [group.id]).includes(item.id)
    );

    let minAllowedStartM = 0;
    let maxAllowedEndM = 24 * 60;

    otherItems.forEach((other) => {
      const otherDayIndices = getItemDays(other)
        .map((dk) => DAY_INDEX[dk])
        .filter((idx) => idx !== undefined);
      const overlapsSpan = otherDayIndices.some(
        (otherDayIdx) => otherDayIdx >= startDay && otherDayIdx <= endDay
      );
      if (overlapsSpan) {
        const oStart = parseTimeToMinutes(other.start, 0);
        const oEnd = parseTimeToMinutes(other.end, 24 * 60);

        if (oEnd <= startM && oEnd > minAllowedStartM) {
          minAllowedStartM = oEnd;
        }
        if (oStart >= endM && oStart < maxAllowedEndM) {
          maxAllowedEndM = oStart;
        }
      }
    });

    setResizing({
      id: group.id,
      group,
      direction,
      initialX: e.clientX,
      initialY: e.clientY,
      initialStartM: startM,
      initialEndM: endM,
      currentStartM: startM,
      currentEndM: endM,
      initialStartDayIdx: group.startDayIdx,
      initialEndDayIdx: group.endDayIdx,
      currentStartDayIdx: group.startDayIdx,
      currentEndDayIdx: group.endDayIdx,
      minAllowedStartM,
      maxAllowedEndM,
      gridRect,
    });
  };

  const handleItemClick = (e, group) => {
    e?.stopPropagation?.();
    if (justFinishedDraggingRef.current || resizing) {
      justFinishedDraggingRef.current = false;
      return;
    }
    onOpenEditModal(group);
  };

  const handleColumnMouseDown = (e, dayKey) => {
    if (e.button !== 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const clickHourFloat = relativeY / HOUR_HEIGHT;
    const maxStartMinutes = Math.min(23 * 60 + 30, Math.max(startHour * 60, endHour * 60 - 30));
    const clickMinutes = Math.min(
      maxStartMinutes,
      Math.max(startHour * 60, startHour * 60 + Math.floor(clickHourFloat * 2) * 30)
    );

    const dayIdx = DAY_INDEX[dayKey];
    const currentLayoutItems = layoutItemsRef.current || [];

    const existingLayoutItem = currentLayoutItems.find((item) => {
      const inDay = dayIdx >= item.startDayIdx && dayIdx <= item.endDayIdx;
      return inDay && clickMinutes >= item.startM && clickMinutes < item.endM;
    });

    if (existingLayoutItem) {
      handleItemClick(e, existingLayoutItem.group);
      return;
    }

    let maxEndMinutes = 24 * 60;
    currentLayoutItems.forEach((item) => {
      const inDay = dayIdx >= item.startDayIdx && dayIdx <= item.endDayIdx;
      if (inDay && item.startM > clickMinutes && item.startM < maxEndMinutes) {
        maxEndMinutes = item.startM;
      }
    });

    const defaultEndM = Math.min(maxEndMinutes, Math.min(24 * 60, clickMinutes + 60));

    setCreatingDrag({
      dayKey,
      dayIdx,
      startY: e.clientY,
      columnRect: rect,
      startM: clickMinutes,
      currentM: defaultEndM,
      maxM: maxEndMinutes,
      isDragging: false,
    });
  };

  return {
    resizing,
    creatingDrag,
    handleResizeMouseDown,
    handleItemClick,
    handleColumnMouseDown,
  };
}
