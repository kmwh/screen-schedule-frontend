import React from 'react';
import { Plus, Trash2, Check, ChevronUp, ChevronDown } from 'lucide-react';
import { getTagData } from '@/shared/constants/colors';

export const TodoSectionCard = ({
  section,
  inputValue,
  priorityValue,
  onInputChange,
  onPriorityChange,
  onUpdateTitle,
  onDeleteSection,
  onAddItem,
  onToggleItem,
  onMoveItem,
  onDeleteItem,
}) => {
  const tag = getTagData(section.color || 'blue');
  const items = section.items || [];
  const totalCount = items.length;
  const completedCount = items.filter((i) => i.completed).length;

  return (
    <div className="flex flex-col rounded-xl bg-[#111215] border border-white/[0.06] shadow-xs overflow-hidden transition-all hover:border-white/[0.12]">
      {/* Section Header */}
      <div className="px-3.5 py-2.5 border-b border-white/[0.06] bg-[#141519] flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 mr-2">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: tag.dot }}
          />
          <input
            type="text"
            value={section.title}
            onChange={(e) => onUpdateTitle(section.id, e.target.value)}
            className="text-xs font-semibold text-zinc-100 bg-transparent border-b border-transparent hover:border-white/10 focus:border-[#5ea881]/60 px-1 py-0.5 rounded transition-colors w-full focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="text-[10px] font-mono text-zinc-500">
            {completedCount}/{totalCount}
          </span>
          <button
            type="button"
            onClick={() => onDeleteSection(section.id)}
            className="p-1 rounded-md text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="섹션 삭제"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Add Bar */}
      <div className="p-2 border-b border-white/[0.06] bg-[#101114] flex items-center gap-1.5">
        <input
          type="text"
          placeholder="새 할 일 입력 후 Enter..."
          value={inputValue}
          onChange={(e) => onInputChange(section.id, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onAddItem(section.id);
          }}
          className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60"
        />

        <select
          value={priorityValue}
          onChange={(e) => onPriorityChange(section.id, e.target.value)}
          className="px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[10px] text-zinc-400 focus:outline-none font-mono"
          title="우선순위"
        >
          <option value="high" className="bg-[#15161c] text-rose-400">High</option>
          <option value="medium" className="bg-[#15161c] text-amber-400">Med</option>
          <option value="low" className="bg-[#15161c] text-zinc-400">Low</option>
        </select>

        <button
          type="button"
          onClick={() => onAddItem(section.id)}
          className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 transition-colors cursor-pointer"
          title="추가"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Items List */}
      <div className="p-2 flex-1 flex flex-col gap-1 min-h-[140px] max-h-[340px] overflow-y-auto custom-scrollbar">
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 text-[11px] py-6">
            <span>할 일이 없습니다.</span>
          </div>
        ) : (
          items.map((item, index) => (
            <div
              key={item.id}
              className={`group flex items-center justify-between p-2 rounded-lg transition-colors ${
                item.completed ? 'bg-white/[0.015] opacity-50' : 'hover:bg-white/[0.03]'
              }`}
            >
              <div className="flex items-start gap-2.5 flex-1 min-w-0 mr-1">
                <button
                  type="button"
                  onClick={() => onToggleItem(section.id, item.id)}
                  className={`w-4 h-4 rounded-md mt-0.5 flex items-center justify-center flex-shrink-0 transition-all cursor-pointer ${
                    item.completed
                      ? 'bg-[#5ea881] text-zinc-950 font-bold'
                      : 'border border-white/20 hover:border-white/40 bg-transparent'
                  }`}
                >
                  {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </button>

                <span
                  className={`text-xs break-words leading-tight ${
                    item.completed ? 'line-through text-zinc-500' : 'text-zinc-200'
                  }`}
                >
                  {item.text}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {item.priority && (
                  <span
                    className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                      item.priority === 'high'
                        ? 'text-rose-400 bg-rose-500/10'
                        : item.priority === 'medium'
                        ? 'text-amber-400 bg-amber-500/10'
                        : 'text-zinc-500 bg-white/[0.04]'
                    }`}
                  >
                    {item.priority[0].toUpperCase()}
                  </span>
                )}

                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => onMoveItem(section.id, index, -1)}
                    disabled={index === 0}
                    className="p-1 text-zinc-500 hover:text-zinc-200 disabled:opacity-20 cursor-pointer"
                  >
                    <ChevronUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveItem(section.id, index, 1)}
                    disabled={index === items.length - 1}
                    className="p-1 text-zinc-500 hover:text-zinc-200 disabled:opacity-20 cursor-pointer"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(section.id, item.id)}
                    className="p-1 text-zinc-500 hover:text-rose-400 ml-0.5 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
