import React, { useState } from 'react';
import { COLOR_TAGS } from '@/shared/constants/colors';
import { DEFAULT_TODO_DATA, MAX_TODO_SECTIONS } from '../constants';
import { TodoToolbar } from './TodoToolbar';
import { TodoSectionCard } from './TodoSectionCard';

export const TodoEditor = ({
  todoData,
  setTodoData,
  onSaveTodo,
  onLoadTodo,
}) => {
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionColor, setNewSectionColor] = useState('blue');
  const [isAddingSection, setIsAddingSection] = useState(false);

  const [itemInputs, setItemInputs] = useState({});
  const [itemPriorities, setItemPriorities] = useState({});

  const sections = todoData.sections || [];
  const totalItemCount = sections.reduce((acc, s) => acc + (s.items?.length || 0), 0);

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
      return { ...sec, items: [...sec.items, newItem] };
    });

    setTodoData({ ...todoData, sections: updated });
    setItemInputs((prev) => ({ ...prev, [sectionId]: '' }));
  };

  const handleDeleteItem = (sectionId, itemId) => {
    const updated = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return { ...sec, items: sec.items.filter((it) => it.id !== itemId) };
    });
    setTodoData({ ...todoData, sections: updated });
  };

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

  const handleCreateSection = (e) => {
    e.preventDefault();
    if (!newSectionTitle.trim()) return;
    if (sections.length >= MAX_TODO_SECTIONS) {
      alert(`섹션은 최대 ${MAX_TODO_SECTIONS}개까지 생성 가능합니다.`);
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

  const handleDeleteSection = (sectionId) => {
    if (window.confirm('이 섹션과 포함된 모든 할 일을 삭제하시겠습니까?')) {
      setTodoData({ ...todoData, sections: sections.filter((s) => s.id !== sectionId) });
    }
  };

  const handleUpdateSectionTitle = (sectionId, title) => {
    const updated = sections.map((sec) =>
      sec.id === sectionId ? { ...sec, title } : sec
    );
    setTodoData({ ...todoData, sections: updated });
  };

  const handleClearCompleted = () => {
    const updated = sections.map((sec) => ({
      ...sec,
      items: sec.items.filter((it) => !it.completed),
    }));
    setTodoData({ ...todoData, sections: updated });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0e0f12] overflow-hidden select-none">
      <TodoToolbar
        sectionCount={sections.length}
        totalItemCount={totalItemCount}
        onStartAddSection={() => setIsAddingSection(true)}
        onLoadSample={() => setTodoData(DEFAULT_TODO_DATA)}
        onClearCompleted={handleClearCompleted}
        onSaveTodo={onSaveTodo}
        onLoadTodo={onLoadTodo}
      />

      <div className="flex-1 overflow-y-auto p-5">
        {isAddingSection && (
          <div className="mb-5 p-4 rounded-xl bg-[#131418] border border-white/[0.08] shadow-2xl max-w-lg">
            <div className="flex items-center gap-2.5">
              <input
                type="text"
                autoFocus
                placeholder="섹션 이름 (예: Work, Project, Goals)..."
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateSection(e);
                }}
                className="flex-1 px-3 py-2 text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/40"
              />

              <div className="flex items-center gap-1.5">
                {COLOR_TAGS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setNewSectionColor(c.id)}
                    className={`w-4 h-4 rounded-full transition-all cursor-pointer ${
                      newSectionColor === c.id
                        ? 'ring-2 ring-white scale-110 shadow-xs'
                        : 'opacity-40 hover:opacity-80'
                    }`}
                    style={{ backgroundColor: c.dot }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsAddingSection(false)}
                className="px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleCreateSection}
                className="px-3.5 py-1.5 rounded-lg bg-[#5ea881] text-zinc-950 text-xs font-semibold hover:bg-[#6ec297] transition-colors cursor-pointer shadow-xs active:scale-[0.98]"
              >
                추가
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => (
            <TodoSectionCard
              key={section.id}
              section={section}
              inputValue={itemInputs[section.id] || ''}
              priorityValue={itemPriorities[section.id] || 'medium'}
              onInputChange={(id, val) =>
                setItemInputs((prev) => ({ ...prev, [id]: val }))
              }
              onPriorityChange={(id, val) =>
                setItemPriorities((prev) => ({ ...prev, [id]: val }))
              }
              onUpdateTitle={handleUpdateSectionTitle}
              onDeleteSection={handleDeleteSection}
              onAddItem={handleAddItem}
              onToggleItem={handleToggleItem}
              onMoveItem={handleMoveItem}
              onDeleteItem={handleDeleteItem}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
