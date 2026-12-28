import React, { useState, useRef, useCallback } from 'react';
import { ConfirmModal } from '@/shared/components/ConfirmModal';
import { HOUR_HEIGHT } from '../constants';
import {
  INDEX_TO_DAY,
  groupConnectedEvents,
  layoutConnectedEvents,
  normalizeScheduleData,
  getActiveSchedule,
} from '../utils/scheduleLayout';
import { useScheduleInteractions } from '../hooks/useScheduleInteractions';
import { ScheduleTabsBar } from './ScheduleTabsBar';
import { ScheduleToolbar } from './ScheduleToolbar';
import { ScheduleTimetableGrid } from './ScheduleTimetableGrid';
import { ScheduleModal } from './ScheduleModal';
import { CreateScheduleModal, RenameScheduleModal } from './ScheduleManageModals';

export const ScheduleEditor = ({
  scheduleData,
  setScheduleData,
  onSaveSchedule,
  onLoadSchedule,
  onNotify,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalDay, setModalDay] = useState('mon');
  const [modalHour, setModalHour] = useState(9);
  const [modalStart, setModalStart] = useState('09:00');
  const [modalEnd, setModalEnd] = useState('10:00');

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newScheduleName, setNewScheduleName] = useState('');
  const [copyCurrentEvents, setCopyCurrentEvents] = useState(false);
  const [renameModalData, setRenameModalData] = useState({
    isOpen: false,
    scheduleId: null,
    name: '',
  });
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    description: '',
    confirmLabel: '삭제',
    onConfirm: null,
  });

  const gridContainerRef = useRef(null);

  const normalized = normalizeScheduleData(scheduleData);
  const schedules = normalized.schedules;
  const activeScheduleId = normalized.activeScheduleId;
  const activeSchedule = getActiveSchedule(normalized);
  const activeItems = activeSchedule.items || [];

  const startHour = Math.min(Math.max(0, activeSchedule.startHour ?? 9), 23);
  const endHour = Math.min(Math.max(startHour + 1, activeSchedule.endHour ?? 22), 24);
  const hours = Array.from({ length: endHour - startHour }, (_, idx) => startHour + idx);
  const totalHeight = (endHour - startHour) * HOUR_HEIGHT;

  const updateActiveSchedule = useCallback(
    (updater) => {
      setScheduleData((prev) => {
        const norm = normalizeScheduleData(prev);
        const newSchedules = norm.schedules.map((s) => {
          if (s.id === norm.activeScheduleId) {
            const patch = typeof updater === 'function' ? updater(s) : updater;
            return { ...s, ...patch, updatedAt: Date.now() };
          }
          return s;
        });
        return { ...norm, schedules: newSchedules };
      });
    },
    [setScheduleData]
  );

  const handleOpenNewModal = useCallback(({ dayKey, hour, start, end }) => {
    setSelectedItem(null);
    setModalDay(dayKey);
    setModalHour(hour);
    setModalStart(start);
    setModalEnd(end);
    setModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((group) => {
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
  }, []);

  const connectedGroups = groupConnectedEvents(activeItems);

  const layoutItemsRef = useRef([]);
  const {
    resizing,
    creatingDrag,
    handleResizeMouseDown,
    handleItemClick,
    handleColumnMouseDown,
  } = useScheduleInteractions({
    activeItems,
    startHour,
    endHour,
    layoutItemsRef,
    gridContainerRef,
    updateActiveSchedule,
    onOpenNewModal: handleOpenNewModal,
    onOpenEditModal: handleOpenEditModal,
  });

  const layoutItems = layoutConnectedEvents(
    connectedGroups,
    startHour,
    endHour,
    HOUR_HEIGHT,
    resizing
  );
  layoutItemsRef.current = layoutItems;

  const handleSelectSchedule = (id) => {
    setScheduleData((prev) => ({ ...normalizeScheduleData(prev), activeScheduleId: id }));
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
        ? activeItems.map((it) => ({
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
    onNotify?.({ message: `'${title}' 스케줄을 생성했습니다.`, type: 'success' });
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
      return { ...norm, activeScheduleId: newId, schedules: newSchedules };
    });
    onNotify?.({ message: `'${duplicated.name}' 스케줄을 복제했습니다.`, type: 'success' });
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
      onNotify?.({ message: '최소 1개의 스케줄이 유지되어야 합니다.', type: 'error' });
      return;
    }
    const target = schedules.find((s) => s.id === scheduleId);
    setConfirmState({
      isOpen: true,
      title: '스케줄 삭제',
      description: `'${target?.name || '선택한'}' 스케줄과 포함된 일정(${(target?.items || []).length}개)을 삭제하시겠습니까?`,
      confirmLabel: '스케줄 삭제',
      onConfirm: () => {
        setScheduleData((prev) => {
          const norm = normalizeScheduleData(prev);
          const remaining = norm.schedules.filter((s) => s.id !== scheduleId);
          const nextActiveId =
            norm.activeScheduleId === scheduleId
              ? remaining[0]?.id || 'default'
              : norm.activeScheduleId;
          return { ...norm, activeScheduleId: nextActiveId, schedules: remaining };
        });
        onNotify?.({ message: `'${target?.name || '선택한'}' 스케줄을 삭제했습니다.`, type: 'info' });
      },
    });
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
    if (activeItems.length === 0) return;
    setConfirmState({
      isOpen: true,
      title: '모든 일정 비우기',
      description: `'${activeSchedule.name}' 스케줄의 일정 ${activeItems.length}개를 모두 삭제하시겠습니까?`,
      confirmLabel: '모두 비우기',
      onConfirm: () => {
        updateActiveSchedule({ items: [] });
        onNotify?.({ message: `'${activeSchedule.name}'의 일정을 모두 비웠습니다.`, type: 'info' });
      },
    });
  };

  return (
    <div
      className={`flex-1 flex flex-col h-full min-w-0 bg-[#0b0c0f] overflow-hidden select-none ${
        resizing
          ? resizing.direction === 'left' || resizing.direction === 'right'
            ? 'cursor-ew-resize'
            : 'cursor-ns-resize'
          : ''
      }`}
    >
      <ScheduleTabsBar
        schedules={schedules}
        activeScheduleId={activeScheduleId}
        onSelect={handleSelectSchedule}
        onRename={(sch) =>
          setRenameModalData({ isOpen: true, scheduleId: sch.id, name: sch.name })
        }
        onDuplicate={handleDuplicateSchedule}
        onDelete={handleDeleteSchedule}
        onCreate={() => {
          setNewScheduleName(`스케줄 ${schedules.length + 1}`);
          setCopyCurrentEvents(false);
          setCreateModalOpen(true);
        }}
      />

      <ScheduleToolbar
        startHour={startHour}
        endHour={endHour}
        itemCount={activeItems.length}
        onAddEvent={() =>
          handleOpenNewModal({ dayKey: 'mon', hour: 10, start: '10:00', end: '11:00' })
        }
        onClearAll={handleClearAll}
        onStartHourChange={(val) => {
          const parsed = parseInt(val, 10);
          if (parsed < endHour) updateActiveSchedule({ startHour: parsed });
        }}
        onEndHourChange={(val) => {
          const parsed = parseInt(val, 10);
          if (parsed > startHour) updateActiveSchedule({ endHour: parsed });
        }}
        onSaveSchedule={onSaveSchedule}
        onLoadSchedule={onLoadSchedule}
      />

      <ScheduleTimetableGrid
        gridContainerRef={gridContainerRef}
        hours={hours}
        startHour={startHour}
        totalHeight={totalHeight}
        layoutItems={layoutItems}
        creatingDrag={creatingDrag}
        onColumnMouseDown={handleColumnMouseDown}
        onItemClick={handleItemClick}
        onResizeMouseDown={handleResizeMouseDown}
        onDeleteGroup={handleDeleteGroup}
      />

      <ScheduleModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveItem}
        onDelete={(id) =>
          handleDeleteGroup(selectedItem?.itemIds ? selectedItem.itemIds : [id])
        }
        initialData={selectedItem}
        defaultDay={modalDay}
        defaultHour={modalHour}
        defaultStart={modalStart}
        defaultEnd={modalEnd}
        existingItems={activeItems}
      />

      <CreateScheduleModal
        isOpen={createModalOpen}
        name={newScheduleName}
        copyCurrentEvents={copyCurrentEvents}
        activeScheduleName={activeSchedule.name}
        activeItemCount={activeItems.length}
        onNameChange={setNewScheduleName}
        onCopyChange={setCopyCurrentEvents}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateSchedule}
      />

      <RenameScheduleModal
        isOpen={renameModalData.isOpen}
        name={renameModalData.name}
        onNameChange={(name) => setRenameModalData((prev) => ({ ...prev, name }))}
        onClose={() => setRenameModalData({ isOpen: false, scheduleId: null, name: '' })}
        onSubmit={handleRenameSubmit}
      />

      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        description={confirmState.description}
        confirmLabel={confirmState.confirmLabel}
        onClose={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmState.onConfirm}
      />
    </div>
  );
};
