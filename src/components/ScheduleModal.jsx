import React, { useState, useEffect } from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS } from '../constants/defaults';
import { parseTimeToMinutes } from '../utils/scheduleLayout';
import { hexToRgba } from '../utils/colorUtils';
import { X, Trash2, Check, Calendar, AlertCircle } from 'lucide-react';

export const ScheduleModal = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialData,
  defaultDay = 'mon',
  defaultHour = 9,
  defaultStart,
  defaultEnd,
  existingItems = [],
}) => {
  const [selectedDays, setSelectedDays] = useState([defaultDay]);
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('10:00');
  const [end, setEnd] = useState('11:30');
  const [tag, setTag] = useState('blue');
  const [note, setNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setErrorMessage('');
    if (initialData) {
      const days =
        Array.isArray(initialData.days) && initialData.days.length > 0
          ? initialData.days
          : [initialData.day || defaultDay];
      setSelectedDays(days);
      setTitle(initialData.title || '');
      setStart(initialData.start || '10:00');
      setEnd(initialData.end || '11:30');
      setTag(initialData.tag || 'blue');
      setNote(initialData.note || '');
    } else {
      setSelectedDays([defaultDay]);
      const startFormatted = defaultStart || `${String(defaultHour).padStart(2, '0')}:00`;
      const endFormatted = defaultEnd || `${String(Math.min(defaultHour + 1, 24)).padStart(2, '0')}:00`;
      setStart(startFormatted);
      setEnd(endFormatted);
      setTitle('');
      setTag('blue');
      setNote('');
    }
  }, [initialData, defaultDay, defaultHour, defaultStart, defaultEnd, isOpen]);

  if (!isOpen) return null;

  const handleToggleDay = (dayKey) => {
    if (errorMessage) setErrorMessage('');
    if (selectedDays.includes(dayKey)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((k) => k !== dayKey));
      }
    } else {
      setSelectedDays([...selectedDays, dayKey]);
    }
  };

  const handleSelectWeekdays = () => {
    if (errorMessage) setErrorMessage('');
    setSelectedDays(['mon', 'tue', 'wed', 'thu', 'fri']);
  };

  const handleSelectWeekend = () => {
    if (errorMessage) setErrorMessage('');
    setSelectedDays(['sat', 'sun']);
  };

  const handleSelectEveryday = () => {
    if (errorMessage) setErrorMessage('');
    setSelectedDays(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!title.trim()) {
      setErrorMessage('일정 제목을 입력해주세요.');
      return;
    }
    if (selectedDays.length === 0) {
      setErrorMessage('최소 1개 이상의 요일을 선택해주세요.');
      return;
    }

    const startM = parseTimeToMinutes(start);
    const endM = parseTimeToMinutes(end);
    if (endM <= startM) {
      setErrorMessage('종료 시간은 시작 시간보다 늦어야 합니다.');
      return;
    }

    // Overlap collision check across all selected days
    const ignoredIds = initialData
      ? initialData.itemIds || [initialData.id]
      : [];

    for (const dKey of selectedDays) {
      const dayConflicting = existingItems.find((other) => {
        if (ignoredIds.includes(other.id)) return false;
        const otherDays =
          Array.isArray(other.days) && other.days.length > 0
            ? other.days
            : [other.day];
        if (!otherDays.includes(dKey)) return false;

        const oStart = parseTimeToMinutes(other.start);
        const oEnd = parseTimeToMinutes(other.end);
        return startM < oEnd && endM > oStart;
      });

      if (dayConflicting) {
        const dObj = DAYS_OF_WEEK.find((d) => d.key === dKey);
        const dayLabel = dObj ? dObj.label : dKey;
        setErrorMessage(
          `${dayLabel}에 이미 시간이 겹치는 일정이 있습니다: "${dayConflicting.title}" (${dayConflicting.start} ~ ${dayConflicting.end})`
        );
        return;
      }
    }

    if (initialData) {
      const originalIds = initialData.itemIds || [initialData.id];
      const items = selectedDays.map((dKey, idx) => ({
        id:
          originalIds[idx] ||
          `sch-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
        day: dKey,
        title: title.trim(),
        start,
        end,
        tag,
        note: note.trim(),
      }));
      onSave(items, originalIds);
    } else {
      const items = selectedDays.map((dKey, idx) => ({
        id: `sch-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
        day: dKey,
        title: title.trim(),
        start,
        end,
        tag,
        note: note.trim(),
      }));
      onSave(items);
    }
    onClose();
  };

  const timeOptions = [];
  for (let h = 0; h <= 23; h++) {
    const hh = String(h).padStart(2, '0');
    timeOptions.push(`${hh}:00`);
    timeOptions.push(`${hh}:30`);
  }
  timeOptions.push('24:00');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none">
      <div className="relative w-full max-w-md bg-[#131418] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden text-xs">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] bg-[#101114]">
          <h3 className="font-semibold text-zinc-100 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#5ea881]" />
            <span>{initialData ? '일정 수정' : '새 일정 등록'}</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
              일정 제목
            </label>
            <input
              type="text"
              required
              autoFocus
              placeholder="예: 프로젝트 싱크 회의, 코어 개발..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/40"
            />
          </div>

          {/* Multi-Day Selection */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-medium text-zinc-400 flex items-center gap-1">
                <span>요일 선택</span>
                {selectedDays.length > 1 && (
                  <span className="text-[#71cf9d] font-mono text-[10px]">
                    ({selectedDays.length}개 선택됨)
                  </span>
                )}
              </label>

              {/* Quick Select Buttons */}
              <div className="flex items-center gap-1 text-[10px]">
                <button
                  type="button"
                  onClick={handleSelectWeekdays}
                  className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  title="월~금 평일 일괄 선택"
                >
                  평일
                </button>
                <button
                  type="button"
                  onClick={handleSelectWeekend}
                  className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  title="토~일 주말 일괄 선택"
                >
                  주말
                </button>
                <button
                  type="button"
                  onClick={handleSelectEveryday}
                  className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  title="월~일 매일 일괄 선택"
                >
                  매일
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {DAYS_OF_WEEK.map((d) => {
                const isSelected = selectedDays.includes(d.key);
                return (
                  <button
                    type="button"
                    key={d.key}
                    onClick={() => handleToggleDay(d.key)}
                    className={`py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#5ea881]/20 border-[#5ea881] text-[#71cf9d] font-semibold shadow-xs'
                        : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.15]'
                    }`}
                  >
                    <div className="text-[9px] uppercase font-mono opacity-80 leading-none">
                      {d.en}
                    </div>
                    <div className="text-xs mt-0.5">{d.short}</div>
                  </button>
                );
              })}
            </div>
            {selectedDays.length > 1 && (
              <p className="mt-1 text-[10px] text-zinc-500">
                * 선택한 {selectedDays.length}개 요일에 동일한 시간({start} ~ {end})으로 일정이 등록됩니다.
              </p>
            )}
          </div>

          {/* Time range */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
                시작 시간
              </label>
              <select
                value={start}
                onChange={(e) => {
                  if (errorMessage) setErrorMessage('');
                  setStart(e.target.value);
                }}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 focus:outline-none focus:border-[#5ea881]/60 font-mono text-xs"
              >
                {timeOptions.map((t) => (
                  <option key={`start-${t}`} value={t} className="bg-[#15161c] text-zinc-200">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
                종료 시간
              </label>
              <select
                value={end}
                onChange={(e) => {
                  if (errorMessage) setErrorMessage('');
                  setEnd(e.target.value);
                }}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 focus:outline-none focus:border-[#5ea881]/60 font-mono text-xs"
              >
                {timeOptions.map((t) => (
                  <option key={`end-${t}`} value={t} className="bg-[#15161c] text-zinc-200">
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Color tag */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-medium text-zinc-400">
                라벨 색상
              </label>
              {(() => {
                const currentTag = COLOR_TAGS.find((c) => c.id === tag) || COLOR_TAGS[0];
                return (
                  <span
                    className="px-2 py-0.5 rounded-md text-[10px] font-medium flex items-center gap-1.5 border"
                    style={{
                      backgroundColor: hexToRgba(currentTag.dot, 20),
                      borderColor: hexToRgba(currentTag.dot, 40),
                      color: currentTag.dot,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: currentTag.dot }}
                    />
                    <span>{currentTag.name}</span>
                  </span>
                );
              })()}
            </div>
            <div className="flex items-center gap-2 flex-wrap p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06]">
              {COLOR_TAGS.map((c) => {
                const isSelected = tag === c.id;
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setTag(c.id)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-white scale-110 shadow-md'
                        : 'opacity-50 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.dot }}
                    title={c.name}
                  >
                    {isSelected && <Check className="w-3 h-3 text-zinc-950 stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
              메모 (선택)
            </label>
            <input
              type="text"
              placeholder="예: 2층 대회의실 / 노트북 지참"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/40 text-xs"
            />
          </div>

          {/* Error Message if collision or invalid */}
          {errorMessage && (
            <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/40 flex items-start gap-2 text-rose-300 text-[11px] leading-relaxed">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{errorMessage}</div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-2 flex items-center justify-between border-t border-white/[0.06]">
            {initialData ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(initialData.id);
                  onClose();
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>삭제</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-white/[0.08] cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 font-semibold text-xs shadow-xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                {initialData ? '저장' : selectedDays.length > 1 ? `${selectedDays.length}개 요일 등록` : '추가'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
