import React, { useState, useEffect, useRef } from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS } from '../constants/defaults';
import { ScheduleModal } from './ScheduleModal';
import {
  DAY_INDEX,
  INDEX_TO_DAY,
  parseTimeToMinutes,
  formatMinutesToTime,
  groupConnectedEvents,
  layoutConnectedEvents,
  normalizeScheduleData,
  getActiveSchedule,
} from '../utils/scheduleLayout';
import {
  Plus,
  Trash2,
  Clock,
  X,
  MoveHorizontal,
  MoveVertical,
  CloudUpload,
  CloudDownload,
  Lock,
  Loader2,
  Calendar,
  Edit2,
  Copy,
} from 'lucide-react';
import { useGoogleAuth } from '../context/GoogleAuthContext';

const HOUR_HEIGHT = 58; // pixels per hour row in the timetable

export const ScheduleEditor = ({
  scheduleData,
  setScheduleData,
  onSaveSchedule,
  onLoadSchedule,
}) => {
  const { isLoggedIn, openAuthModal, isSyncing } = useGoogleAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalDay, setModalDay] = useState('mon');
  const [modalHour, setModalHour] = useState(9);
  const [modalStart, setModalStart] = useState('09:00');
  const [modalEnd, setModalEnd] = useState('10:00');

  // Multi-schedule management state & modals
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newScheduleName, setNewScheduleName] = useState('');
  const [copyCurrentEvents, setCopyCurrentEvents] = useState(false);
  const [renameModalData, setRenameModalData] = useState({
    isOpen: false,
    scheduleId: null,
    name: '',
  });

  const createInputRef = useRef(null);
  const renameInputRef = useRef(null);

  useEffect(() => {
    if (createModalOpen) {
      setTimeout(() => {
        createInputRef.current?.focus();
      }, 50);
    }
  }, [createModalOpen]);

  useEffect(() => {
    if (renameModalData.isOpen) {
      setTimeout(() => {
        renameInputRef.current?.focus();
        renameInputRef.current?.select();
      }, 50);
    }
  }, [renameModalData.isOpen]);

  // Mouse drag-resize state (supports 'bottom', 'top', 'left', 'right')
  const [resizing, setResizing] = useState(null);

  // Mouse drag-to-create state on empty space
  const [creatingDrag, setCreatingDrag] = useState(null);

  const gridContainerRef = useRef(null);
  const isActualDragRef = useRef(false);
  const justFinishedDraggingRef = useRef(false);

  const normalized = normalizeScheduleData(scheduleData);
  const schedules = normalized.schedules;
  const activeScheduleId = normalized.activeScheduleId;
  const activeSchedule = getActiveSchedule(normalized);

  const startHour = Math.min(Math.max(0, activeSchedule.startHour ?? 9), 23);
  const endHour = Math.min(Math.max(startHour + 1, activeSchedule.endHour ?? 22), 24);

  const hours = [];
  for (let h = startHour; h < endHour; h++) {
    hours.push(h);
  }

  const totalHeight = (endHour - startHour) * HOUR_HEIGHT;

  const updateActiveSchedule = (updater) => {
    setScheduleData((prev) => {
      const norm = normalizeScheduleData(prev);
      const newSchedules = norm.schedules.map((s) => {
        if (s.id === norm.activeScheduleId) {
          const patch = typeof updater === 'function' ? updater(s) : updater;
          return { ...s, ...patch, updatedAt: Date.now() };
        }
        return s;
      });
      return {
        ...norm,
        schedules: newSchedules,
      };
    });
  };

  const handleSelectSchedule = (id) => {
    setScheduleData((prev) => {
      const norm = normalizeScheduleData(prev);
      return {
        ...norm,
        activeScheduleId: id,
      };
    });
  };

  const openCreateModal = () => {
    setNewScheduleName(`스케줄 ${schedules.length + 1}`);
    setCopyCurrentEvents(false);
    setCreateModalOpen(true);
  };

  const handleCreateSchedule = (e) => {
    e?.preventDefault();
    const title = newScheduleName.trim() || `스케줄 ${schedules.length + 1}`;
    const newId = `sch-${Date.now()}`;
    const newSchedule = {
      id: newId,
      name: title,
      startHour: copyCurrentEvents ? activeSchedule.startHour : 9,
      endHour: copyCurrentEvents ? activeSchedule.endHour : 22,
      items: copyCurrentEvents
        ? (activeSchedule.items || []).map((it) => ({
            ...it,
            id: `sch-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
          }))
        : [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setScheduleData((prev) => {
      const norm = normalizeScheduleData(prev);
      return {
        ...norm,
        activeScheduleId: newId,
        schedules: [...norm.schedules, newSchedule],
      };
    });
    setCreateModalOpen(false);
    setNewScheduleName('');
  };

  const handleDuplicateSchedule = (scheduleId) => {
    const target = schedules.find((s) => s.id === scheduleId) || activeSchedule;
    const newId = `sch-${Date.now()}`;
    const duplicated = {
      id: newId,
      name: `${target.name} (복사본)`,
      startHour: target.startHour,
      endHour: target.endHour,
      items: (target.items || []).map((it) => ({
        ...it,
        id: `sch-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      })),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setScheduleData((prev) => {
      const norm = normalizeScheduleData(prev);
      const targetIndex = norm.schedules.findIndex((s) => s.id === scheduleId);
      const newSchedules = [...norm.schedules];
      newSchedules.splice(targetIndex + 1, 0, duplicated);
      return {
        ...norm,
        activeScheduleId: newId,
        schedules: newSchedules,
      };
    });
  };

  const openRenameModal = (sch) => {
    setRenameModalData({
      isOpen: true,
      scheduleId: sch.id,
      name: sch.name,
    });
  };

  const handleRenameSubmit = (e) => {
    e?.preventDefault();
    if (!renameModalData.name.trim()) return;
    setScheduleData((prev) => {
      const norm = normalizeScheduleData(prev);
      return {
        ...norm,
        schedules: norm.schedules.map((s) =>
          s.id === renameModalData.scheduleId
            ? { ...s, name: renameModalData.name.trim(), updatedAt: Date.now() }
            : s
        ),
      };
    });
    setRenameModalData({ isOpen: false, scheduleId: null, name: '' });
  };

  const handleDeleteSchedule = (scheduleId) => {
    if (schedules.length <= 1) {
      alert('최소 1개의 스케줄이 유지되어야 합니다.');
      return;
    }
    const target = schedules.find((s) => s.id === scheduleId);
    if (!window.confirm(`'${target?.name || '선택한'}' 스케줄을 삭제하시겠습니까?`)) {
      return;
    }
    setScheduleData((prev) => {
      const norm = normalizeScheduleData(prev);
      const remaining = norm.schedules.filter((s) => s.id !== scheduleId);
      const nextActiveId =
        norm.activeScheduleId === scheduleId
          ? remaining[0]?.id || 'default'
          : norm.activeScheduleId;
      return {
        ...norm,
        activeScheduleId: nextActiveId,
        schedules: remaining,
      };
    });
  };

  // Handle live resizing in 4 directions (vertical start/end & horizontal day span)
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
      } else if (resizing.direction === 'right') {
        if (resizing.gridRect) {
          const colWidth = resizing.gridRect.width / 7;
          const mouseColIdx = Math.floor((e.clientX - resizing.gridRect.left) / colWidth);
          const targetDay = Math.min(6, Math.max(resizing.initialStartDayIdx, mouseColIdx));

          let canExpand = true;
          const otherItems = (activeSchedule.items || []).filter(
            (item) => !(resizing.group.itemIds || [resizing.group.id]).includes(item.id)
          );
          for (let d = resizing.initialStartDayIdx; d <= targetDay; d++) {
            const dKey = INDEX_TO_DAY[d];
            const collision = otherItems.some((other) => {
              if (other.day !== dKey) return false;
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
        }
      } else if (resizing.direction === 'left') {
        if (resizing.gridRect) {
          const colWidth = resizing.gridRect.width / 7;
          const mouseColIdx = Math.floor((e.clientX - resizing.gridRect.left) / colWidth);
          const targetDay = Math.max(0, Math.min(resizing.initialEndDayIdx, mouseColIdx));

          let canExpand = true;
          const otherItems = (activeSchedule.items || []).filter(
            (item) => !(resizing.group.itemIds || [resizing.group.id]).includes(item.id)
          );
          for (let d = targetDay; d <= resizing.initialEndDayIdx; d++) {
            const dKey = INDEX_TO_DAY[d];
            const collision = otherItems.some((other) => {
              if (other.day !== dKey) return false;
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
      }
    };

    const handleMouseUp = () => {
      if (isActualDragRef.current && resizing) {
        // Suppress any follow-up click that would open modal
        justFinishedDraggingRef.current = true;
        setTimeout(() => {
          justFinishedDraggingRef.current = false;
        }, 250);

        const newStart = formatMinutesToTime(resizing.currentStartM);
        const newEnd = formatMinutesToTime(resizing.currentEndM);
        const startDay = Math.min(resizing.currentStartDayIdx, resizing.currentEndDayIdx);
        const endDay = Math.max(resizing.currentStartDayIdx, resizing.currentEndDayIdx);

        // Compute target days array
        const targetDays = [];
        for (let i = startDay; i <= endDay; i++) {
          targetDays.push(INDEX_TO_DAY[i]);
        }

        // Directly apply changes without any confirmation modal!
        updateActiveSchedule((cur) => {
          const oldItems = cur.items || [];
          const originalIds = resizing.group.itemIds || [resizing.group.id];
          const filtered = oldItems.filter(
            (item) => !originalIds.includes(item.id)
          );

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

          return {
            items: [...filtered, ...replacementItems],
          };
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
  }, [resizing, setScheduleData, activeSchedule.items]);

  // Handle drag-to-create on empty column space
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
        // Simple click without dragging
        const clickedHour = Math.floor(creatingDrag.startM / 60);
        const sTime = formatMinutesToTime(creatingDrag.startM);
        const eTime = formatMinutesToTime(creatingDrag.currentM);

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

  const handleResizeMouseDown = (e, group, direction) => {
    e.preventDefault();
    e.stopPropagation();

    isActualDragRef.current = false;
    justFinishedDraggingRef.current = false;

    const startM = parseTimeToMinutes(group.start, startHour * 60);
    const endM = parseTimeToMinutes(group.end, (startHour + 1) * 60);

    const gridEl = gridContainerRef.current;
    const gridRect = gridEl ? gridEl.getBoundingClientRect() : null;

    // Boundary constraints across all days this group occupies
    const startDay = group.startDayIdx;
    const endDay = group.endDayIdx;
    const otherItems = (activeSchedule.items || []).filter(
      (item) => !(group.itemIds || [group.id]).includes(item.id)
    );

    let minAllowedStartM = 0;
    let maxAllowedEndM = 24 * 60;

    otherItems.forEach((other) => {
      const otherDayIdx = DAY_INDEX[other.day];
      if (otherDayIdx !== undefined && otherDayIdx >= startDay && otherDayIdx <= endDay) {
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

  const handleColumnMouseDown = (e, dayKey) => {
    if (e.button !== 0) return; // Only primary mouse button

    const rect = e.currentTarget.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const clickHourFloat = relativeY / HOUR_HEIGHT;
    const clickMinutes = Math.min(
      23 * 60 + 30,
      Math.max(
        startHour * 60,
        startHour * 60 + Math.floor(clickHourFloat * 2) * 30
      )
    );

    const dayIdx = DAY_INDEX[dayKey];

    // If an existing event occupies this minute on this day, open that event directly!
    const existingLayoutItem = layoutItems.find((item) => {
      const inDay = dayIdx >= item.startDayIdx && dayIdx <= item.endDayIdx;
      return inDay && clickMinutes >= item.startM && clickMinutes < item.endM;
    });

    if (existingLayoutItem) {
      handleItemClick(e, existingLayoutItem.group);
      return;
    }

    // Find the next event starting after clickMinutes on this day to prevent collision
    let maxEndMinutes = 24 * 60;
    layoutItems.forEach((item) => {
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

  const handleItemClick = (e, group) => {
    e?.stopPropagation?.();
    // If just finished resizing or dragging, do not open modal!
    if (justFinishedDraggingRef.current || resizing) {
      justFinishedDraggingRef.current = false;
      return;
    }

    setSelectedItem({
      id: group.id,
      itemIds: group.itemIds || [group.id],
      title: group.title,
      start: group.start,
      end: group.end,
      tag: group.tag,
      note: group.note,
      day: INDEX_TO_DAY[group.startDayIdx],
      days: group.days,
    });
    setModalDay(INDEX_TO_DAY[group.startDayIdx] || 'mon');
    setModalStart(group.start || '09:00');
    setModalEnd(group.end || '10:00');
    setModalOpen(true);
  };

  const handleSaveItem = (itemOrItems, originalIds = []) => {
    const list = Array.isArray(itemOrItems) ? itemOrItems : [itemOrItems];
    updateActiveSchedule((cur) => {
      let newItems = [...(cur.items || [])];
      if (originalIds && originalIds.length > 0) {
        newItems = newItems.filter((i) => !originalIds.includes(i.id));
      }
      list.forEach((item) => {
        const existingIndex = newItems.findIndex((i) => i.id === item.id);
        if (existingIndex >= 0) {
          newItems[existingIndex] = item;
        } else {
          newItems.push(item);
        }
      });
      return { items: newItems };
    });
  };

  const handleDeleteGroup = (itemIds) => {
    updateActiveSchedule((cur) => ({
      items: (cur.items || []).filter((i) => !itemIds.includes(i.id)),
    }));
  };

  const handleClearAll = () => {
    if (window.confirm(`'${activeSchedule.name}' 스케줄의 모든 일정을 삭제하시겠습니까?`)) {
      updateActiveSchedule({ items: [] });
    }
  };

  const handleStartHourChange = (newStart) => {
    const val = parseInt(newStart, 10);
    if (val < endHour) {
      updateActiveSchedule({ startHour: val });
    }
  };

  const handleEndHourChange = (newEnd) => {
    const val = parseInt(newEnd, 10);
    if (val > startHour) {
      updateActiveSchedule({ endHour: val });
    }
  };

  const getTagData = (tagId) => {
    return COLOR_TAGS.find((t) => t.id === tagId) || COLOR_TAGS[0];
  };

  // Group identical schedules across consecutive days into wide connected events
  const connectedGroups = groupConnectedEvents(activeSchedule.items || []);
  const layoutItems = layoutConnectedEvents(
    connectedGroups,
    startHour,
    endHour,
    HOUR_HEIGHT,
    resizing
  );

  return (
    <div
      className={`flex-1 flex flex-col h-full bg-[#18191e] overflow-hidden select-none ${
        resizing
          ? resizing.direction === 'left' || resizing.direction === 'right'
            ? 'cursor-ew-resize'
            : 'cursor-ns-resize'
          : ''
      }`}
    >
      {/* 1. Schedule Switcher & Multi-schedule Tabs Row */}
      <div className="px-5 py-2.5 border-b border-[#252835] bg-[#14151a] flex items-center justify-between gap-3 overflow-x-auto scrollbar-thin">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8e92a2] mr-1 flex-shrink-0 select-none">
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
                  onClick={() => handleSelectSchedule(sch.id)}
                  className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border select-none ${
                    isActive
                      ? 'bg-[#222533] text-white border-[#5ea881]/80 shadow-xs ring-1 ring-[#5ea881]/30'
                      : 'bg-[#181a22] text-[#8e92a2] hover:text-[#dadde6] hover:bg-[#1f212c] border-[#292b38]'
                  }`}
                  title={`'${sch.name}' 스케줄 선택 (일정 ${count}개)`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5ea881] flex-shrink-0 animate-pulse" />
                  )}
                  <span className="truncate max-w-[130px]">{sch.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono flex-shrink-0 ${
                      isActive
                        ? 'bg-[#5ea881]/20 text-[#71cf9d]'
                        : 'bg-[#262835] text-[#7d8191]'
                    }`}
                  >
                    {count}
                  </span>

                  {/* Actions for Active Schedule */}
                  {isActive && (
                    <div
                      className="flex items-center gap-0.5 ml-1 pl-1 border-l border-white/10"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => openRenameModal(sch)}
                        className="p-1 rounded hover:bg-white/10 text-[#8e92a2] hover:text-white transition-colors"
                        title="스케줄 이름 변경"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateSchedule(sch.id)}
                        className="p-1 rounded hover:bg-white/10 text-[#8e92a2] hover:text-white transition-colors"
                        title="스케줄 복제"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      {schedules.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteSchedule(sch.id)}
                          className="p-1 rounded hover:bg-rose-500/20 text-[#8e92a2] hover:text-rose-400 transition-colors"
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

            {/* + 새 스케줄 생성 버튼 */}
            <button
              type="button"
              onClick={openCreateModal}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#181a24] hover:bg-[#202330] text-[#71cf9d] hover:text-[#8ee6b4] text-xs font-medium border border-dashed border-[#5ea881]/40 hover:border-[#5ea881] transition-all cursor-pointer shadow-xs active:scale-[0.98]"
              title="새로운 스케줄 생성"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>새 스케줄</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Action Toolbar */}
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
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#7d8191] hover:text-[#c2c5d2] hover:bg-[#1c1d24] text-xs transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>비우기</span>
          </button>

          <span className="text-[#3b3e4c] mx-0.5">|</span>

          {/* 스케줄 자동 동기화 상태 및 즉시 저장 */}
          {!isLoggedIn ? (
            <button
              onClick={() => openAuthModal('save_schedule')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#1f212c] hover:bg-[#282a38] text-[#a4a9bc] hover:text-[#dadde6] text-xs font-medium transition-all border border-[#34384c] shadow-xs group"
              title="구글 로그인 시 스케줄 변경 사항이 드라이브에 자동 저장됩니다."
            >
              <Lock className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
              <span>자동 동기화 (로그인 필요)</span>
            </button>
          ) : (
            <button
              onClick={onSaveSchedule}
              disabled={isSyncing}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all border shadow-xs ${
                isSyncing
                  ? 'bg-[#1b2535] text-[#93c5fd] border-[#2563eb]/40 cursor-wait'
                  : 'bg-[#16291e] hover:bg-[#1f3829] text-[#71cf9d] border-[#276743] cursor-pointer'
              }`}
              title="스케줄 변경 시 드라이브에 자동 동기화됩니다. 클릭 시 지금 즉시 저장합니다."
            >
              {isSyncing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#93c5fd]" />
                  <span>자동 동기화 중...</span>
                </>
              ) : (
                <>
                  <CloudUpload className="w-3.5 h-3.5 text-[#5ea881]" />
                  <span>자동 동기화 활성</span>
                </>
              )}
            </button>
          )}

          {/* 구글 드라이브에서 불러오기 */}
          <button
            onClick={() => {
              if (!isLoggedIn) {
                openAuthModal('load');
              } else if (onLoadSchedule) {
                onLoadSchedule();
              }
            }}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[#8e92a2] hover:text-[#dadde6] hover:bg-[#1c1d24] text-xs transition-colors border border-[#292b36]"
            title={isLoggedIn ? '구글 드라이브에서 스케줄 불러오기' : '구글 로그인 후 불러오기'}
          >
            {isLoggedIn ? (
              <CloudDownload className="w-3.5 h-3.5 text-[#73a2e6]" />
            ) : (
              <Lock className="w-3 h-3 text-[#6e7281]" />
            )}
            <span>불러오기</span>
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
              onClick={() => updateActiveSchedule({ startHour: 0, endHour: 24 })}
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
              onClick={() => updateActiveSchedule({ startHour: 9, endHour: 22 })}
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
          <span className="text-[#6e7281] ml-1">총 {(activeSchedule.items || []).length}개</span>
        </div>
      </div>

      {/* Interactive Timetable Grid (좌우 연속 일정 연결 & 마우스 상하/좌우 조절) */}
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

          {/* Timetable Body (Left time axis + 7-day unified canvas) */}
          <div
            className="grid grid-cols-[68px_1fr] relative"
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

            {/* 7-Days Continuous Grid Canvas */}
            <div
              ref={gridContainerRef}
              className="relative h-full w-full overflow-hidden"
            >
              {/* Layer 1: Background Columns & Hour Dividers for Click / Drag-to-Create */}
              <div className="grid grid-cols-7 h-full w-full absolute inset-0 z-0">
                {DAYS_OF_WEEK.map((d) => (
                  <div
                    key={d.key}
                    onMouseDown={(e) => handleColumnMouseDown(e, d.key)}
                    className="relative h-full border-r last:border-r-0 border-[#272936] cursor-crosshair"
                    title={`${d.label}: 클릭하거나 드래그하여 일정 추가`}
                  >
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
                  </div>
                ))}
              </div>

              {/* Layer 2: Connected Event Blocks Layer (Can span across multiple days horizontally!) */}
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
                  const spanDays = item.spanDays;

                  return (
                    <div
                      key={group.id}
                      onClick={(e) => handleItemClick(e, group)}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                      }}
                      style={{
                        top: `${item.top}px`,
                        height: `${item.height}px`,
                        left: `calc(${item.leftPercent}% + 2px)`,
                        width: `calc(${item.widthPercent}% - 4px)`,
                        borderLeft: `3.5px solid ${tag.dot}`,
                      }}
                      className={`absolute rounded bg-[#242633] hover:bg-[#2b2e3e] border border-[#353849] hover:border-[#4c5067] p-1.5 flex flex-col justify-between text-left transition-shadow shadow-sm cursor-pointer pointer-events-auto overflow-hidden group/item select-none ${
                        isBeingResized ? 'ring-2 ring-[#5ea881] shadow-2xl z-30' : ''
                      }`}
                      title={`${group.title} (${displayStart} ~ ${displayEnd})\n클릭: 수정 / 모서리 드래그: 시간 및 요일 범위 조절`}
                    >
                      {/* Top Resize Handle (시작 시간 조절) */}
                      <div
                        onMouseDown={(e) => handleResizeMouseDown(e, group, 'top')}
                        className="absolute top-0 left-0 right-0 h-2 cursor-n-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                        title="마우스로 드래그하여 일정 시작 시간 조절"
                      >
                        <div className="w-8 h-0.5 rounded-full bg-white/40 hover:bg-white/90 transition-colors" />
                      </div>

                      {/* Left Resize Handle (시작 요일 조절 - 좌우 수정) */}
                      <div
                        onMouseDown={(e) => handleResizeMouseDown(e, group, 'left')}
                        className="absolute left-0 top-0 bottom-0 w-2.5 cursor-w-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                        title="좌측으로 드래그하여 시작 요일 변경"
                      >
                        <div className="w-1 h-5 rounded-full bg-white/40 hover:bg-[#5ea881] transition-colors shadow-xs" />
                      </div>

                      <div className="min-w-0 pointer-events-none px-1">
                        {/* Event Header: Time & Multi-day Tag + Quick X Delete Button */}
                        <div className="flex items-center justify-between font-mono text-[#8e92a2] text-[10px] leading-tight">
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="truncate">
                              {displayStart}~{displayEnd}
                            </span>
                            {spanDays > 1 && (
                              <span className="px-1 py-0.2 rounded bg-[#5ea881]/20 text-[#71cf9d] text-[9px] font-sans font-semibold">
                                {DAYS_OF_WEEK[item.startDayIdx].short}~{DAYS_OF_WEEK[item.endDayIdx].short} ({spanDays}일)
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteGroup(group.itemIds);
                            }}
                            className="w-4 h-4 rounded flex items-center justify-center text-[#7d8191] hover:text-rose-400 hover:bg-rose-500/20 transition-all flex-shrink-0 ml-1 pointer-events-auto"
                            title="일정 빠른 삭제 (X)"
                          >
                            <X className="w-3 h-3 stroke-[2.5]" />
                          </button>
                        </div>

                        {/* Event Title */}
                        <div className="font-semibold text-[#dadde6] truncate text-xs mt-0.5 leading-snug">
                          {group.title}
                        </div>
                      </div>

                      {/* Note (if sufficient block height) */}
                      {group.note && item.height >= 46 && (
                        <div className="text-[10px] text-[#7d8191] truncate opacity-90 mt-auto pt-0.5 px-1 pointer-events-none">
                          {group.note}
                        </div>
                      )}

                      {/* Right Resize Handle (종료 요일 조절 - 좌우 수정) */}
                      <div
                        onMouseDown={(e) => handleResizeMouseDown(e, group, 'right')}
                        className="absolute right-0 top-0 bottom-0 w-2.5 cursor-e-resize flex items-center justify-center opacity-0 group-hover/item:opacity-100 hover:!opacity-100 transition-opacity z-20"
                        title="우측으로 드래그하여 요일 확장/축소"
                      >
                        <div className="w-1 h-5 rounded-full bg-white/40 hover:bg-[#5ea881] transition-colors shadow-xs" />
                      </div>

                      {/* Bottom Resize Handle (종료 시간 늘리기/줄이기) */}
                      <div
                        onMouseDown={(e) => handleResizeMouseDown(e, group, 'bottom')}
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

      {/* Schedule Edit/Create Modal */}
      <ScheduleModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveItem}
        onDelete={(id) => {
          if (selectedItem?.itemIds) {
            handleDeleteGroup(selectedItem.itemIds);
          } else {
            handleDeleteGroup([id]);
          }
        }}
        initialData={selectedItem}
        defaultDay={modalDay}
        defaultHour={modalHour}
        defaultStart={modalStart}
        defaultEnd={modalEnd}
        existingItems={activeSchedule.items || []}
      />

      {/* Create Schedule Modal */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setCreateModalOpen(false)}
        >
          <div
            className="bg-[#1e2029] border border-[#2e3142] rounded-xl shadow-2xl w-full max-w-md p-5 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#2a2d3c]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#5ea881]" />
                <h3 className="text-sm font-semibold text-[#dadde6]">새 스케줄 생성</h3>
              </div>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                className="text-[#7d8191] hover:text-[#dadde6] p-1 rounded hover:bg-[#282a38] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSchedule} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#9ca1b0] mb-1.5">
                  스케줄 이름
                </label>
                <input
                  type="text"
                  ref={createInputRef}
                  value={newScheduleName}
                  onChange={(e) => setNewScheduleName(e.target.value)}
                  placeholder="예: 2학기 시간표, 운동 루틴, 시험 기간 등"
                  maxLength={40}
                  className="w-full bg-[#16171e] border border-[#2d3040] focus:border-[#5ea881] rounded-lg px-3 py-2 text-xs text-[#dadde6] placeholder-[#5a5e70] focus:outline-none transition-colors"
                />
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-lg bg-[#16171e] border border-[#292c3a] cursor-pointer hover:bg-[#1b1d26] transition-colors">
                <input
                  type="checkbox"
                  checked={copyCurrentEvents}
                  onChange={(e) => setCopyCurrentEvents(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded accent-[#5ea881] bg-[#1a1b22] border-[#323647] cursor-pointer flex-shrink-0"
                />
                <div className="text-xs">
                  <span className="text-[#dadde6] font-medium">현재 스케줄 일정 복사</span>
                  <span className="text-[#7d8191] block text-[11px] mt-0.5 leading-relaxed">
                    '{activeSchedule.name}'의 일정({(activeSchedule.items || []).length}개)과 시간 설정을 복사하여 생성합니다.
                  </span>
                </div>
              </label>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2a2d3c]">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#252834] hover:bg-[#2d3040] text-[#a4a9bc] hover:text-[#dadde6] text-xs font-medium transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#68b88f] text-[#121316] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  생성하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Rename Schedule Modal */}
      {renameModalData.isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setRenameModalData({ isOpen: false, scheduleId: null, name: '' })}
        >
          <div
            className="bg-[#1e2029] border border-[#2e3142] rounded-xl shadow-2xl w-full max-w-sm p-5 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#2a2d3c]">
              <div className="flex items-center gap-2">
                <Edit2 className="w-4 h-4 text-[#5ea881]" />
                <h3 className="text-sm font-semibold text-[#dadde6]">스케줄 이름 변경</h3>
              </div>
              <button
                type="button"
                onClick={() => setRenameModalData({ isOpen: false, scheduleId: null, name: '' })}
                className="text-[#7d8191] hover:text-[#dadde6] p-1 rounded hover:bg-[#282a38] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRenameSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#9ca1b0] mb-1.5">
                  새 이름
                </label>
                <input
                  type="text"
                  ref={renameInputRef}
                  value={renameModalData.name}
                  onChange={(e) =>
                    setRenameModalData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  maxLength={40}
                  className="w-full bg-[#16171e] border border-[#2d3040] focus:border-[#5ea881] rounded-lg px-3 py-2 text-xs text-[#dadde6] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2a2d3c]">
                <button
                  type="button"
                  onClick={() => setRenameModalData({ isOpen: false, scheduleId: null, name: '' })}
                  className="px-3.5 py-1.5 rounded-lg bg-[#252834] hover:bg-[#2d3040] text-[#a4a9bc] hover:text-[#dadde6] text-xs font-medium transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#68b88f] text-[#121316] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  변경 완료
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
