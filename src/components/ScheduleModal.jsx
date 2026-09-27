import React, { useState, useEffect } from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS } from '../constants/defaults';
import { X, Trash2, Check, Clock, Calendar } from 'lucide-react';

export const ScheduleModal = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialData,
  defaultDay = 'mon',
  defaultHour = 9,
}) => {
  const [day, setDay] = useState(defaultDay);
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('10:00');
  const [end, setEnd] = useState('11:30');
  const [tag, setTag] = useState('blue');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (initialData) {
      setDay(initialData.day || defaultDay);
      setTitle(initialData.title || '');
      setStart(initialData.start || '10:00');
      setEnd(initialData.end || '11:30');
      setTag(initialData.tag || 'blue');
      setNote(initialData.note || '');
    } else {
      setDay(defaultDay);
      const startFormatted = `${String(defaultHour).padStart(2, '0')}:00`;
      const endFormatted = `${String(Math.min(defaultHour + 1, 23)).padStart(2, '0')}:00`;
      setStart(startFormatted);
      setEnd(endFormatted);
      setTitle('');
      setTag('blue');
      setNote('');
    }
  }, [initialData, defaultDay, defaultHour, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: initialData ? initialData.id : `sch-${Date.now()}`,
      day,
      title: title.trim(),
      start,
      end,
      tag,
      note: note.trim(),
    });
    onClose();
  };

  // Time options (every 30 mins)
  const timeOptions = [];
  for (let h = 6; h <= 23; h++) {
    const hh = String(h).padStart(2, '0');
    timeOptions.push(`${hh}:00`);
    timeOptions.push(`${hh}:30`);
  }
  timeOptions.push('24:00');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#18181b] border border-[#27272a] rounded-2xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#27272a]">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            {initialData ? '일정 수정' : '새 일정 등록'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              일정 제목 <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              autoFocus
              placeholder="예: 주간 스프린트 회의, 코어 개발..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Day selection */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              요일 선택
            </label>
            <div className="grid grid-cols-7 gap-1">
              {DAYS_OF_WEEK.map((d) => (
                <button
                  type="button"
                  key={d.key}
                  onClick={() => setDay(d.key)}
                  className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                    day === d.key
                      ? 'bg-blue-600 border-blue-500 text-white font-bold shadow-sm'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {d.short}
                </button>
              ))}
            </div>
          </div>

          {/* Time range */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                시작 시간
              </label>
              <select
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                {timeOptions.map((t) => (
                  <option key={`start-${t}`} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                종료 시간
              </label>
              <select
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                {timeOptions.map((t) => (
                  <option key={`end-${t}`} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Color tag */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              라벨 색상
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {COLOR_TAGS.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setTag(c.id)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform ${
                    tag === c.id ? 'ring-2 ring-white scale-110' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.dot }}
                  title={c.name}
                >
                  {tag === c.id && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              메모 및 세부 내용 (선택)
            </label>
            <input
              type="text"
              placeholder="예: 2층 대회의실 / 준비물: 노트북"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-between border-t border-[#27272a]">
            {initialData ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(initialData.id);
                  onClose();
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 text-xs font-medium transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>일정 삭제</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg bg-zinc-800 text-zinc-300 hover:bg-zinc-700 text-xs font-medium transition-colors"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-md shadow-blue-600/30"
              >
                {initialData ? '수정 완료' : '일정 등록'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
