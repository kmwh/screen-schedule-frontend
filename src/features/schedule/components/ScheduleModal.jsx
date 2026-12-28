import React, { useState, useEffect } from 'react';
import { X, Trash2, Check, Calendar, AlertCircle, Clock } from 'lucide-react';
import { COLOR_TAGS } from '@/shared/constants/colors';
import { hexToRgba } from '@/shared/utils/colorUtils';
import { DAYS_OF_WEEK } from '../constants';
import { parseTimeToMinutes } from '../utils/scheduleLayout';

const TIME_OPTIONS = (() => {
  const options = [];
  for (let h = 0; h <= 23; h++) {
    const hh = String(h).padStart(2, '0');
    options.push(`${hh}:00`);
    options.push(`${hh}:30`);
  }
  options.push('24:00');
  return options;
})();

function formatDuration(start, end) {
  const diff = parseTimeToMinutes(end) - parseTimeToMinutes(start);
  if (diff <= 0) return null;
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;
  if (hrs > 0 && mins > 0) return `${hrs}시간 ${mins}분`;
  if (hrs > 0) return `${hrs}시간`;
  return `${mins}분`;
}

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
      const endFormatted =
        defaultEnd || `${String(Math.min(defaultHour + 1, 24)).padStart(2, '0')}:00`;
      setStart(startFormatted);
      setEnd(endFormatted);
      setTitle('');
      setTag('blue');
      setNote('');
    }
  }, [initialData, defaultDay, defaultHour, defaultStart, defaultEnd, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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

  const applyPresetDays = (days) => {
    if (errorMessage) setErrorMessage('');
    setSelectedDays(days);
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

    const ignoredIds = initialData ? initialData.itemIds || [initialData.id] : [];

    for (const dKey of selectedDays) {
      const dayConflicting = existingItems.find((other) => {
        if (ignoredIds.includes(other.id)) return false;
        const otherDays =
          Array.isArray(other.days) && other.days.length > 0 ? other.days : [other.day];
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

  const currentTag = COLOR_TAGS.find((c) => c.id === tag) || COLOR_TAGS[0];
  const durationLabel = formatDuration(start, end);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none animate-studio-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md bg-[#13151a] border border-white/[0.1] rounded-2xl shadow-2xl studio-bevel overflow-hidden text-xs animate-studio-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] bg-[#101216]">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center border"
              style={{
                backgroundColor: hexToRgba(currentTag.dot, 16),
                borderColor: hexToRgba(currentTag.dot, 36),
                color: currentTag.dot,
              }}
            >
              <Calendar className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-100 text-[13px] leading-tight">
                {initialData ? '일정 수정' : '새 일정 등록'}
              </h3>
              <p className="text-[10.5px] text-zinc-500 mt-0.5">
                요일과 시간, 라벨 색상을 설정하세요
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
              일정 제목
            </label>
            <input
              type="text"
              required
              autoFocus
              placeholder="예: 프로젝트 싱크 회의, 집중 코어 개발..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.09] text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-2 focus:ring-[#5ea881]/20 transition-all"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-medium text-zinc-400 flex items-center gap-1.5">
                <span>요일 선택</span>
                {selectedDays.length > 1 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-[#5ea881]/15 text-[#71cf9d] font-mono text-[10px]">
                    {selectedDays.length}일
                  </span>
                )}
              </label>

              <div className="flex items-center gap-1 text-[10.5px]">
                {[
                  { label: '평일', days: ['mon', 'tue', 'wed', 'thu', 'fri'] },
                  { label: '주말', days: ['sat', 'sun'] },
                  { label: '매일', days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPresetDays(preset.days)}
                    className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07] transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {DAYS_OF_WEEK.map((d) => {
                const isSelected = selectedDays.includes(d.key);
                return (
                  <button
                    type="button"
                    key={d.key}
                    onClick={() => handleToggleDay(d.key)}
                    className={`py-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#5ea881]/20 border-[#5ea881]/70 text-[#86e0b1] font-semibold studio-bevel'
                        : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.14]'
                    }`}
                  >
                    <div className="text-[9px] uppercase font-mono opacity-75 leading-none">
                      {d.en}
                    </div>
                    <div className="text-xs mt-1">{d.short}</div>
                  </button>
                );
              })}
            </div>
            {selectedDays.length > 1 && (
              <p className="mt-1.5 text-[10.5px] text-zinc-500">
                연속된 요일은 타임라인에서 하나의 연결된 일정 블록으로 표시됩니다.
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-medium text-zinc-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-500" />
                <span>시간 설정</span>
              </label>
              {durationLabel ? (
                <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10.5px] text-[#71cf9d] font-medium">
                  {durationLabel}
                </span>
              ) : (
                <span className="text-[10.5px] text-rose-400">종료 시간을 확인하세요</span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                aria-label="시작 시간"
                value={start}
                onChange={(e) => {
                  if (errorMessage) setErrorMessage('');
                  setStart(e.target.value);
                }}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.09] text-zinc-200 focus:outline-none focus:border-[#5ea881]/60 font-mono tabular-nums text-xs cursor-pointer"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={`start-${t}`} value={t} className="bg-[#15161c] text-zinc-200">
                    시작 · {t}
                  </option>
                ))}
              </select>
              <select
                aria-label="종료 시간"
                value={end}
                onChange={(e) => {
                  if (errorMessage) setErrorMessage('');
                  setEnd(e.target.value);
                }}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.09] text-zinc-200 focus:outline-none focus:border-[#5ea881]/60 font-mono tabular-nums text-xs cursor-pointer"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={`end-${t}`} value={t} className="bg-[#15161c] text-zinc-200">
                    종료 · {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-medium text-zinc-400">라벨 색상</label>
              <span
                className="px-2 py-0.5 rounded-md text-[10.5px] font-medium flex items-center gap-1.5 border"
                style={{
                  backgroundColor: hexToRgba(currentTag.dot, 18),
                  borderColor: hexToRgba(currentTag.dot, 38),
                  color: currentTag.dot,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: currentTag.dot }}
                />
                <span>{currentTag.name}</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-1.5 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              {COLOR_TAGS.map((c) => {
                const isSelected = tag === c.id;
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setTag(c.id)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-white ring-offset-2 ring-offset-[#13151a] scale-110'
                        : 'opacity-55 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.dot }}
                    title={c.name}
                    aria-label={c.name}
                  >
                    {isSelected && <Check className="w-3 h-3 text-zinc-950 stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
              메모 (선택)
            </label>
            <input
              type="text"
              placeholder="예: 2층 대회의실 / 노트북 지참"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.09] text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-2 focus:ring-[#5ea881]/20 text-xs transition-all"
            />
          </div>

          {errorMessage && (
            <div className="p-2.5 rounded-xl bg-rose-500/[0.12] border border-rose-500/35 flex items-start gap-2 text-rose-300 text-[11px] leading-relaxed">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{errorMessage}</div>
            </div>
          )}

          <div className="pt-3 flex items-center justify-between border-t border-white/[0.06]">
            {initialData ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(initialData.id);
                  onClose();
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs transition-colors cursor-pointer"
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
                className="px-4 py-1.5 rounded-lg bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 font-semibold text-xs shadow-sm transition-all cursor-pointer active:scale-[0.98]"
              >
                {initialData
                  ? '변경 저장'
                  : selectedDays.length > 1
                  ? `${selectedDays.length}개 요일 등록`
                  : '일정 추가'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
