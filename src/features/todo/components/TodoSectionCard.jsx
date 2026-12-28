import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, ChevronUp, ChevronDown, CornerDownLeft } from 'lucide-react';
import { COLOR_TAGS, getTagData } from '@/shared/constants/colors';

const PRIORITY_META = {
  high: {
    label: '높음',
    badgeClass: 'text-rose-300 bg-rose-500/[0.12] border-rose-500/25',
    dotClass: 'bg-rose-400',
  },
  medium: {
    label: '보통',
    badgeClass: 'text-amber-300 bg-amber-500/[0.12] border-amber-500/25',
    dotClass: 'bg-amber-400',
  },
  low: {
    label: '낮음',
    badgeClass: 'text-zinc-400 bg-white/[0.04] border-white/[0.07]',
    dotClass: 'bg-zinc-500',
  },
};

export const TodoSectionCard = ({
  section,
  inputValue,
  priorityValue,
  onInputChange,
  onPriorityChange,
  onUpdateTitle,
  onUpdateColor,
  onDeleteSection,
  onAddItem,
  onToggleItem,
  onCyclePriority,
  onMoveItem,
  onDeleteItem,
}) => {
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);

  useEffect(() => {
    if (!isColorPickerOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsColorPickerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isColorPickerOpen]);

  const tag = getTagData(section.color || 'blue');
  const items = section.items || [];
  const totalCount = items.length;
  const completedCount = items.filter((i) => i.completed).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="relative flex flex-col rounded-2xl studio-card overflow-hidden transition-all hover:border-white/[0.13]">
      {/* Top Color Accent Hairline */}
      <div
        className="h-[2px] w-full opacity-80"
        style={{
          background: `linear-gradient(90deg, ${tag.dot}, ${tag.dot}33)`,
        }}
      />

      {/* Section Header */}
      <div className="px-3.5 py-2.5 bg-[#15171d] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => setIsColorPickerOpen((prev) => !prev)}
            className="w-5 h-5 rounded-md flex items-center justify-center hover:bg-white/[0.08] transition-colors cursor-pointer flex-shrink-0"
            title="섹션 색상 변경"
            aria-label="섹션 색상 변경"
          >
            <span
              className="w-2.5 h-2.5 rounded-full ring-2 ring-white/10"
              style={{ backgroundColor: tag.dot }}
            />
          </button>

          <input
            type="text"
            value={section.title}
            onChange={(e) => onUpdateTitle(section.id, e.target.value)}
            onBlur={(e) => {
              if (!e.target.value.trim()) {
                onUpdateTitle(section.id, '새 섹션');
              }
            }}
            placeholder="섹션 이름 입력..."
            aria-label="섹션 이름"
            className="text-[12.5px] font-semibold text-zinc-100 bg-transparent border-b border-transparent hover:border-white/15 focus:border-[#5ea881]/60 px-1 py-0.5 rounded transition-colors w-full min-w-0 focus:outline-none placeholder-zinc-600"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="text-[10.5px] font-mono tabular-nums px-1.5 py-0.5 rounded-md bg-white/[0.04] text-zinc-400">
            {completedCount}/{totalCount}
          </span>
          <button
            type="button"
            onClick={() => onDeleteSection(section.id)}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="섹션 삭제"
            aria-label="섹션 삭제"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Inline Color Picker Drawer */}
      {isColorPickerOpen && onUpdateColor && (
        <div className="px-3.5 py-2 bg-[#101216] border-t border-white/[0.06] flex items-center justify-between gap-2 animate-studio-fade">
          <span className="text-[10.5px] text-zinc-500">라벨 색상</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {COLOR_TAGS.map((c) => {
              const isSelected = (section.color || 'blue') === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onUpdateColor(section.id, c.id);
                    setIsColorPickerOpen(false);
                  }}
                  className={`w-4 h-4 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-white scale-110'
                      : 'opacity-55 hover:opacity-100 hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.dot }}
                  title={c.name}
                >
                  {isSelected && <Check className="w-2.5 h-2.5 text-zinc-950 stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Slim Per-Section Progress Bar */}
      <div className="h-[2px] w-full bg-white/[0.04]">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${progressPercent}%`,
            backgroundColor: tag.dot,
          }}
        />
      </div>

      {/* Quick Add Bar (Keyboard-first) */}
      <div className="p-2.5 border-b border-white/[0.06] bg-[#101216]/90 flex items-center gap-1.5">
        <div className="relative flex-1 flex items-center">
          <input
            type="text"
            placeholder="할 일 입력 후 Enter..."
            value={inputValue}
            onChange={(e) => onInputChange(section.id, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onAddItem(section.id);
            }}
            className="w-full pl-2.5 pr-7 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/25 transition-all"
          />
          {inputValue.trim() && (
            <CornerDownLeft className="w-3 h-3 text-[#71cf9d]/70 absolute right-2 pointer-events-none" />
          )}
        </div>

        <select
          aria-label="우선순위 선택"
          value={priorityValue}
          onChange={(e) => onPriorityChange(section.id, e.target.value)}
          className="px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[11px] text-zinc-300 focus:outline-none focus:border-[#5ea881]/60 cursor-pointer"
          title="우선순위"
        >
          <option value="high" className="bg-[#15161c] text-rose-400">높음</option>
          <option value="medium" className="bg-[#15161c] text-amber-400">보통</option>
          <option value="low" className="bg-[#15161c] text-zinc-400">낮음</option>
        </select>

        <button
          type="button"
          onClick={() => onAddItem(section.id)}
          disabled={!inputValue.trim()}
          className="p-1.5 rounded-lg bg-[#5ea881]/[0.18] hover:bg-[#5ea881]/30 disabled:bg-white/[0.03] disabled:text-zinc-600 text-[#71cf9d] border border-[#5ea881]/30 disabled:border-white/[0.06] transition-all cursor-pointer"
          title="할 일 추가"
          aria-label="할 일 추가"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Items List */}
      <div className="p-2 flex-1 flex flex-col gap-1 min-h-[156px] max-h-[360px] overflow-y-auto">
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 text-[11px] py-8 gap-1">
            <span>등록된 할 일이 없습니다</span>
            <span className="text-[10px] text-zinc-600/80">
              위 입력창에서 바로 추가해보세요
            </span>
          </div>
        ) : (
          items.map((item, index) => {
            const priority = PRIORITY_META[item.priority] || PRIORITY_META.low;
            return (
              <div
                key={item.id}
                className={`group flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border transition-all ${
                  item.completed
                    ? 'bg-white/[0.012] border-transparent opacity-55'
                    : 'bg-white/[0.015] border-transparent hover:bg-white/[0.04] hover:border-white/[0.06]'
                }`}
              >
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleItem(section.id, item.id)}
                    aria-label={item.completed ? '완료 취소' : '완료 표시'}
                    className={`w-[17px] h-[17px] rounded-md mt-0.5 flex items-center justify-center flex-shrink-0 transition-all cursor-pointer ${
                      item.completed
                        ? 'bg-[#5ea881] text-zinc-950 shadow-sm'
                        : 'border border-white/25 hover:border-[#71cf9d] bg-white/[0.02]'
                    }`}
                  >
                    {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>

                  <span
                    onClick={() => onToggleItem(section.id, item.id)}
                    className={`text-[12px] break-words leading-snug cursor-pointer ${
                      item.completed ? 'line-through text-zinc-500' : 'text-zinc-200'
                    }`}
                  >
                    {item.text}
                  </span>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  {item.priority && (
                    <button
                      type="button"
                      onClick={() => onCyclePriority?.(section.id, item.id)}
                      title="클릭하여 우선순위 변경"
                      className={`inline-flex items-center gap-1 text-[9.5px] font-medium px-1.5 py-0.5 rounded-md border transition-opacity hover:opacity-85 cursor-pointer ${priority.badgeClass}`}
                    >
                      <span className={`w-1 h-1 rounded-full ${priority.dotClass}`} />
                      <span>{priority.label}</span>
                    </button>
                  )}

                  <div className="hidden group-hover:flex group-focus-within:flex items-center ml-0.5">
                    <button
                      type="button"
                      onClick={() => onMoveItem(section.id, index, -1)}
                      disabled={index === 0}
                      className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] disabled:opacity-20 cursor-pointer"
                      title="위로 이동"
                      aria-label="위로 이동"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onMoveItem(section.id, index, 1)}
                      disabled={index === items.length - 1}
                      className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] disabled:opacity-20 cursor-pointer"
                      title="아래로 이동"
                      aria-label="아래로 이동"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteItem(section.id, item.id)}
                      className="p-1 rounded-md text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      title="삭제"
                      aria-label="항목 삭제"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
