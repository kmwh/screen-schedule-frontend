import React, { useState } from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS, DEFAULT_SCHEDULE_DATA } from '../constants/defaults';
import { ScheduleModal } from './ScheduleModal';
import { Plus, Trash2, RotateCcw, Clock, Sparkles, AlertCircle } from 'lucide-react';

export const ScheduleEditor = ({
  scheduleData,
  setScheduleData,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalDay, setModalDay] = useState('mon');
  const [modalHour, setModalHour] = useState(9);

  const startHour = scheduleData.startHour || 9;
  const endHour = scheduleData.endHour || 22;

  // Generate array of hours
  const hours = [];
  for (let h = startHour; h <= endHour; h++) {
    hours.push(h);
  }

  // Handle adding new item on cell click
  const handleCellClick = (dayKey, hour) => {
    setSelectedItem(null);
    setModalDay(dayKey);
    setModalHour(hour);
    setModalOpen(true);
  };

  // Handle clicking existing item to edit
  const handleItemClick = (e, item) => {
    e.stopPropagation();
    setSelectedItem(item);
    setModalOpen(true);
  };

  // Save item (add or update)
  const handleSaveItem = (item) => {
    const existingIndex = (scheduleData.items || []).findIndex((i) => i.id === item.id);
    let newItems = [...(scheduleData.items || [])];

    if (existingIndex >= 0) {
      newItems[existingIndex] = item;
    } else {
      newItems.push(item);
    }

    setScheduleData({
      ...scheduleData,
      items: newItems,
    });
  };

  // Delete item
  const handleDeleteItem = (itemId) => {
    setScheduleData({
      ...scheduleData,
      items: (scheduleData.items || []).filter((i) => i.id !== itemId),
    });
  };

  // Load sample schedule
  const handleLoadSample = () => {
    setScheduleData(DEFAULT_SCHEDULE_DATA);
  };

  // Clear all items
  const handleClearAll = () => {
    if (window.confirm('등록된 모든 일정을 삭제하시겠습니까?')) {
      setScheduleData({
        ...scheduleData,
        items: [],
      });
    }
  };

  // Update hour range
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
    <div className="flex-1 flex flex-col h-full bg-[#0e0e11] overflow-hidden">
      {/* Action Toolbar */}
      <div className="p-4 border-b border-[#27272a] bg-[#121215] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setSelectedItem(null);
              setModalDay('mon');
              setModalHour(10);
              setModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>새 일정 추가</span>
          </button>

          <button
            onClick={handleLoadSample}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
            title="기본 샘플 일정 데이터 다시 채우기"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>샘플 일정 불러오기</span>
          </button>

          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs font-medium transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>전체 비우기</span>
          </button>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <Clock className="w-3.5 h-3.5 text-zinc-500" />
          <span>시간대 범위:</span>
          <select
            value={startHour}
            onChange={(e) => handleStartHourChange(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-white text-xs"
          >
            {[6, 7, 8, 9, 10, 11, 12].map((h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>
          <span>~</span>
          <select
            value={endHour}
            onChange={(e) => handleEndHourChange(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-white text-xs"
          >
            {[18, 19, 20, 21, 22, 23, 24].map((h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Guide notice */}
      <div className="px-6 py-2 bg-blue-950/20 border-b border-blue-900/30 flex items-center justify-between text-[11px] text-blue-300">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
          <span>테이블의 빈 칸을 클릭하면 해당 시간대에 바로 일정을 등록할 수 있습니다. 등록된 일정을 클릭하면 수정/삭제할 수 있습니다.</span>
        </div>
        <span className="text-zinc-500 font-mono">총 {scheduleData.items?.length || 0}개 일정</span>
      </div>

      {/* Interactive Schedule Timetable Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="min-w-[800px] bg-[#141418] border border-[#27272a] rounded-xl overflow-hidden shadow-lg">
          {/* Day Header Row */}
          <div className="grid grid-cols-[80px_repeat(7,1fr)] bg-zinc-900/90 border-b border-[#27272a] text-xs font-semibold sticky top-0 z-10 backdrop-blur-md">
            <div className="p-3 text-center text-zinc-500 border-r border-[#27272a]">
              시간
            </div>
            {DAYS_OF_WEEK.map((d) => (
              <div
                key={d.key}
                className={`p-3 text-center border-r last:border-r-0 border-[#27272a] ${
                  d.key === 'sat' || d.key === 'sun'
                    ? 'text-rose-400 font-bold bg-rose-500/5'
                    : 'text-zinc-200'
                }`}
              >
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider">
                  {d.en}
                </div>
                <div className="text-sm mt-0.5">{d.label}</div>
              </div>
            ))}
          </div>

          {/* Time Rows */}
          <div className="divide-y divide-[#27272a]/60">
            {hours.map((hour) => {
              const hourStr = `${String(hour).padStart(2, '0')}:00`;
              return (
                <div
                  key={hour}
                  className="grid grid-cols-[80px_repeat(7,1fr)] min-h-[58px] group"
                >
                  {/* Time label */}
                  <div className="p-2 text-center text-xs text-zinc-400 font-mono border-r border-[#27272a] bg-zinc-900/30 flex items-start justify-center pt-3">
                    {hourStr}
                  </div>

                  {/* 7 Days Columns for this hour */}
                  {DAYS_OF_WEEK.map((d) => {
                    // Check if there are events starting in this hour
                    const cellEvents = (scheduleData.items || []).filter((item) => {
                      if (item.day !== d.key) return false;
                      const [h] = item.start.split(':').map(Number);
                      return h === hour;
                    });

                    return (
                      <div
                        key={d.key}
                        onClick={() => handleCellClick(d.key, hour)}
                        className="p-1 border-r last:border-r-0 border-[#27272a]/50 hover:bg-white/[0.03] transition-colors cursor-pointer relative min-h-[58px] flex flex-col gap-1"
                      >
                        {cellEvents.map((event) => {
                          const tag = getTagData(event.tag);
                          return (
                            <div
                              key={event.id}
                              onClick={(e) => handleItemClick(e, event)}
                              className="px-2 py-1.5 rounded-md text-left text-xs transition-all shadow-sm hover:scale-[1.02] hover:z-10 group/item"
                              style={{
                                backgroundColor: tag.solidBg,
                                color: tag.solidText,
                                borderLeft: `3px solid ${tag.dot}`,
                              }}
                            >
                              <div className="text-[10px] font-mono opacity-80 flex items-center justify-between">
                                <span>{event.start} ~ {event.end}</span>
                              </div>
                              <div className="font-semibold text-white truncate text-xs mt-0.5">
                                {event.title}
                              </div>
                              {event.note && (
                                <div className="text-[10px] text-zinc-300/80 truncate">
                                  {event.note}
                                </div>
                              )}
                            </div>
                          );
                        })}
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
      />
    </div>
  );
};
