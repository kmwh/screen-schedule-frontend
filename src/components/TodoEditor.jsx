import React, { useState } from 'react';
import { COLOR_TAGS, DEFAULT_TODO_DATA } from '../constants/defaults';
import {
  Plus,
  Trash2,
  Check,
  ChevronUp,
  ChevronDown,
  Sparkles,
  AlertCircle,
  FolderPlus,
  Tag,
  CheckCircle2,
  Circle,
} from 'lucide-react';

export const TodoEditor = ({
  todoData,
  setTodoData,
}) => {
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionColor, setNewSectionColor] = useState('blue');
  const [isAddingSection, setIsAddingSection] = useState(false);

  // New todo item input state per section
  const [itemInputs, setItemInputs] = useState({});
  const [itemPriorities, setItemPriorities] = useState({});

  const sections = todoData.sections || [];

  // Toggle todo completion
  const handleToggleItem = (sectionId, itemId) => {
    const updated = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        items: sec.items.map((it) =>
          it.id === itemId ? { ...it, completed: !it.completed } : it
        ),
      };
    });
    setTodoData({ ...todoData, sections: updated });
  };

  // Add item to section
  const handleAddItem = (sectionId) => {
    const text = itemInputs[sectionId]?.trim();
    if (!text) return;

    const priority = itemPriorities[sectionId] || 'medium';
    const newItem = {
      id: `todo-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      text,
      completed: false,
      priority,
    };

    const updated = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        items: [...sec.items, newItem],
      };
    });

    setTodoData({ ...todoData, sections: updated });
    setItemInputs({ ...itemInputs, [sectionId]: '' });
  };

  // Delete item
  const handleDeleteItem = (sectionId, itemId) => {
    const updated = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        items: sec.items.filter((it) => it.id !== itemId),
      };
    });
    setTodoData({ ...todoData, sections: updated });
  };

  // Move item up/down
  const handleMoveItem = (sectionId, itemIndex, direction) => {
    const section = sections.find((s) => s.id === sectionId);
    if (!section) return;

    const newIndex = itemIndex + direction;
    if (newIndex < 0 || newIndex >= section.items.length) return;

    const newItems = [...section.items];
    const [moved] = newItems.splice(itemIndex, 1);
    newItems.splice(newIndex, 0, moved);

    const updated = sections.map((sec) =>
      sec.id === sectionId ? { ...sec, items: newItems } : sec
    );
    setTodoData({ ...todoData, sections: updated });
  };

  // Add section
  const handleCreateSection = (e) => {
    e.preventDefault();
    if (!newSectionTitle.trim()) return;
    if (sections.length >= 6) {
      alert('섹션은 최대 6개까지 생성 가능합니다.');
      return;
    }

    const newSec = {
      id: `sec-${Date.now()}`,
      title: newSectionTitle.trim(),
      color: newSectionColor,
      items: [],
    };

    setTodoData({ ...todoData, sections: [...sections, newSec] });
    setNewSectionTitle('');
    setIsAddingSection(false);
  };

  // Delete section
  const handleDeleteSection = (sectionId) => {
    if (window.confirm('이 섹션과 포함된 모든 할 일을 삭제하시겠습니까?')) {
      const updated = sections.filter((s) => s.id !== sectionId);
      setTodoData({ ...todoData, sections: updated });
    }
  };

  // Update section title
  const handleUpdateSectionTitle = (sectionId, title) => {
    const updated = sections.map((sec) =>
      sec.id === sectionId ? { ...sec, title } : sec
    );
    setTodoData({ ...todoData, sections: updated });
  };

  // Load sample todo
  const handleLoadSample = () => {
    setTodoData(DEFAULT_TODO_DATA);
  };

  // Clear completed
  const handleClearCompleted = () => {
    const updated = sections.map((sec) => ({
      ...sec,
      items: sec.items.filter((it) => !it.completed),
    }));
    setTodoData({ ...todoData, sections: updated });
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
            onClick={() => setIsAddingSection(true)}
            disabled={sections.length >= 6}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-md transition-all ${
              sections.length >= 6
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20'
            }`}
          >
            <FolderPlus className="w-4 h-4" />
            <span>새 카테고리 섹션 추가 ({sections.length}/6)</span>
          </button>

          <button
            onClick={handleLoadSample}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>샘플 할 일 불러오기</span>
          </button>

          <button
            onClick={handleClearCompleted}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 text-xs font-medium transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>완료 항목 일괄 정리</span>
          </button>
        </div>

        <div className="text-xs text-zinc-400 font-mono">
          총 {sections.reduce((acc, s) => acc + (s.items?.length || 0), 0)}개 할 일
        </div>
      </div>

      {/* Guide notice */}
      <div className="px-6 py-2 bg-blue-950/20 border-b border-blue-900/30 flex items-center justify-between text-[11px] text-blue-300">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
          <span>섹션별로 할 일을 추가하고, 우선순위를 지정하며 순서를 조절할 수 있습니다. 엔터키를 치면 바로 추가됩니다.</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Modal for adding section */}
        {isAddingSection && (
          <div className="mb-6 p-4 rounded-xl bg-[#18181b] border border-blue-500/50 shadow-xl max-w-xl">
            <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-blue-400" />
              새 섹션 생성
            </h4>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="text"
                autoFocus
                placeholder="섹션 제목 (예: 🚀 Work, 🎯 Goals, 💡 Ideas...)"
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateSection(e);
                }}
                className="flex-1 w-full px-3 py-1.5 text-sm bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />

              <div className="flex items-center gap-1.5">
                {COLOR_TAGS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setNewSectionColor(c.id)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      newSectionColor === c.id ? 'ring-2 ring-white scale-110' : 'opacity-70'
                    }`}
                    style={{ backgroundColor: c.dot }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setIsAddingSection(false)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-400 text-xs hover:text-white"
                >
                  취소
                </button>
                <button
                  onClick={handleCreateSection}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500"
                >
                  생성
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => {
            const tag = getTagData(section.color || 'blue');
            const totalCount = section.items?.length || 0;
            const completedCount = (section.items || []).filter((i) => i.completed).length;

            return (
              <div
                key={section.id}
                className="flex flex-col rounded-xl bg-[#141418] border border-[#27272a] shadow-md overflow-hidden transition-all hover:border-zinc-700"
              >
                {/* Section Header */}
                <div
                  className="px-4 py-3 border-b border-[#27272a] flex items-center justify-between"
                  style={{ borderTop: `3px solid ${tag.dot}` }}
                >
                  <div className="flex items-center gap-2 flex-1 mr-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: tag.dot }}
                    />
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => handleUpdateSectionTitle(section.id, e.target.value)}
                      className="text-sm font-bold text-white bg-transparent border-b border-transparent hover:border-zinc-700 focus:border-blue-500 focus:bg-zinc-900/50 px-1 py-0.5 rounded transition-colors w-full"
                    />
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[11px] font-mono text-zinc-400">
                      {completedCount}/{totalCount}
                    </span>
                    <button
                      onClick={() => handleDeleteSection(section.id)}
                      className="p-1 rounded text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="섹션 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Quick Add Input Bar */}
                <div className="p-3 border-b border-[#27272a]/60 bg-zinc-900/30 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="새 할 일 입력 후 Enter..."
                    value={itemInputs[section.id] || ''}
                    onChange={(e) =>
                      setItemInputs({ ...itemInputs, [section.id]: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddItem(section.id);
                    }}
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                  />

                  {/* Priority selector */}
                  <select
                    value={itemPriorities[section.id] || 'medium'}
                    onChange={(e) =>
                      setItemPriorities({
                        ...itemPriorities,
                        [section.id]: e.target.value,
                      })
                    }
                    className="px-2 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-300 focus:outline-none"
                    title="우선순위"
                  >
                    <option value="high">High</option>
                    <option value="medium">Med</option>
                    <option value="low">Low</option>
                  </select>

                  <button
                    onClick={() => handleAddItem(section.id)}
                    className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                    title="추가"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Items List */}
                <div className="p-3 flex-1 flex flex-col gap-1.5 min-h-[160px] max-h-[380px] overflow-y-auto">
                  {section.items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 text-xs py-8">
                      <span>등록된 할 일이 없습니다.</span>
                      <span className="text-[10px] text-zinc-600 mt-1">상단 입력창에서 추가해보세요.</span>
                    </div>
                  ) : (
                    section.items.map((item, index) => (
                      <div
                        key={item.id}
                        className={`group flex items-center justify-between p-2 rounded-lg border transition-all ${
                          item.completed
                            ? 'bg-zinc-900/40 border-zinc-800/60 opacity-60'
                            : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        {/* Checkbox & text */}
                        <div className="flex items-start gap-2.5 flex-1 min-w-0 mr-2">
                          <button
                            type="button"
                            onClick={() => handleToggleItem(section.id, item.id)}
                            className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${
                              item.completed
                                ? 'bg-blue-600 text-white'
                                : 'border border-zinc-600 hover:border-blue-400 bg-zinc-800'
                            }`}
                          >
                            {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                          </button>

                          <span
                            className={`text-xs break-words select-text ${
                              item.completed
                                ? 'line-through text-zinc-500'
                                : 'text-zinc-200'
                            }`}
                          >
                            {item.text}
                          </span>
                        </div>

                        {/* Priority & Reorder & Delete */}
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {/* Priority badge */}
                          {item.priority && (
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider font-semibold ${
                                item.priority === 'high'
                                  ? 'bg-rose-500/20 text-rose-300'
                                  : item.priority === 'medium'
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-blue-500/20 text-blue-300'
                              }`}
                            >
                              {item.priority}
                            </span>
                          )}

                          {/* Reorder Buttons */}
                          <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleMoveItem(section.id, index, -1)}
                              disabled={index === 0}
                              className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-20"
                              title="위로 이동"
                            >
                              <ChevronUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleMoveItem(section.id, index, 1)}
                              disabled={index === section.items.length - 1}
                              className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-20"
                              title="아래로 이동"
                            >
                              <ChevronDown className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Delete Item */}
                          <button
                            onClick={() => handleDeleteItem(section.id, item.id)}
                            className="p-1 text-zinc-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="삭제"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
