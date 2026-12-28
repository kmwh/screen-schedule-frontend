import React, { useState } from 'react';
import { FolderPlus, Sparkles, Check, X, ListTodo } from 'lucide-react';
import { COLOR_TAGS, getTagData } from '@/shared/constants/colors';
import { ConfirmModal } from '@/shared/components/ConfirmModal';
import { DEFAULT_TODO_DATA, MAX_TODO_SECTIONS } from '../constants';
import { TodoToolbar } from './TodoToolbar';
import { TodoSectionCard } from './TodoSectionCard';

export const TodoEditor = ({
  todoData,
  setTodoData,
  onSaveTodo,
  onLoadTodo,
  onNotify,
}) => {
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionColor, setNewSectionColor] = useState('blue');
  const [isAddingSection, setIsAddingSection] = useState(false);

  const [itemInputs, setItemInputs] = useState({});
  const [itemPriorities, setItemPriorities] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSampleConfirmOpen, setIsSampleConfirmOpen] = useState(false);

  const sections = todoData.sections || [];
  const totalItemCount = sections.reduce((acc, s) => acc + (s.items?.length || 0), 0);
  const completedItemCount = sections.reduce(
    (acc, s) => acc + (s.items || []).filter((i) => i.completed).length,
    0
  );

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
    e?.preventDefault();
    if (!newSectionTitle.trim()) return;
    if (sections.length >= MAX_TODO_SECTIONS) {
      onNotify?.({
        message: `섹션은 최대 ${MAX_TODO_SECTIONS}개까지 생성할 수 있습니다.`,
        type: 'error',
      });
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
    onNotify?.({ message: `'${newSec.title}' 섹션을 추가했습니다.`, type: 'success' });
  };

  const handleRequestDeleteSection = (sectionId) => {
    const target = sections.find((s) => s.id === sectionId);
    if (!target) return;
    setDeleteTarget(target);
  };

  const handleConfirmDeleteSection = () => {
    if (!deleteTarget) return;
    setTodoData({
      ...todoData,
      sections: sections.filter((s) => s.id !== deleteTarget.id),
    });
    onNotify?.({ message: `'${deleteTarget.title}' 섹션을 삭제했습니다.`, type: 'info' });
    setDeleteTarget(null);
  };

  const handleUpdateSectionTitle = (sectionId, title) => {
    const updated = sections.map((sec) =>
      sec.id === sectionId ? { ...sec, title } : sec
    );
    setTodoData({ ...todoData, sections: updated });
  };

  const handleUpdateSectionColor = (sectionId, color) => {
    const updated = sections.map((sec) =>
      sec.id === sectionId ? { ...sec, color } : sec
    );
    setTodoData({ ...todoData, sections: updated });
  };

  const handleCycleItemPriority = (sectionId, itemId) => {
    const nextMap = { high: 'medium', medium: 'low', low: 'high' };
    const updated = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        items: sec.items.map((it) =>
          it.id === itemId
            ? { ...it, priority: nextMap[it.priority || 'medium'] || 'medium' }
            : it
        ),
      };
    });
    setTodoData({ ...todoData, sections: updated });
  };

  const handleLoadSampleClick = () => {
    if (sections.length > 0 && totalItemCount > 0) {
      setIsSampleConfirmOpen(true);
      return;
    }
    setTodoData(DEFAULT_TODO_DATA);
    onNotify?.({ message: '샘플 할 일 목록을 불러왔습니다.', type: 'success' });
  };

  const handleClearCompleted = () => {
    if (completedItemCount === 0) return;
    const updated = sections.map((sec) => ({
      ...sec,
      items: sec.items.filter((it) => !it.completed),
    }));
    setTodoData({ ...todoData, sections: updated });
    onNotify?.({
      message: `완료된 할 일 ${completedItemCount}개를 정리했습니다.`,
      type: 'info',
    });
  };

  const selectedTag = getTagData(newSectionColor);

  return (
    <div className="flex-1 flex flex-col h-full min-w-0 bg-[#0b0c0f] overflow-hidden select-none">
      <TodoToolbar
        sectionCount={sections.length}
        totalItemCount={totalItemCount}
        completedItemCount={completedItemCount}
        onStartAddSection={() => setIsAddingSection(true)}
        onLoadSample={handleLoadSampleClick}
        onClearCompleted={handleClearCompleted}
        onSaveTodo={onSaveTodo}
        onLoadTodo={onLoadTodo}
      />

      <div className="flex-1 overflow-y-auto p-5">
        {isAddingSection && (
          <form
            onSubmit={handleCreateSection}
            className="mb-5 p-4 rounded-2xl studio-card max-w-xl space-y-3 animate-studio-modal"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: selectedTag.dot }}
                />
                <span>새 카테고리 섹션</span>
                <span className="text-[10.5px] font-normal text-zinc-500">
                  ({selectedTag.name})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsAddingSection(false)}
                className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                autoFocus
                placeholder="섹션 이름 (예: Work & Projects, 개인 목표, 학습)..."
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setIsAddingSection(false);
                }}
                className="flex-1 px-3 py-2 text-xs bg-white/[0.03] border border-white/[0.09] rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60 focus:ring-2 focus:ring-[#5ea881]/20 transition-all"
              />
              <button
                type="submit"
                disabled={!newSectionTitle.trim()}
                className="px-4 py-2 rounded-xl bg-[#5ea881] hover:bg-[#6ec297] disabled:opacity-40 disabled:pointer-events-none text-zinc-950 text-xs font-semibold transition-all cursor-pointer shadow-sm active:scale-[0.98]"
              >
                추가
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-zinc-500">섹션 라벨 색상</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {COLOR_TAGS.map((c) => {
                  const isSelected = newSectionColor === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setNewSectionColor(c.id)}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-white ring-offset-2 ring-offset-[#121419] scale-110'
                          : 'opacity-50 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.dot }}
                      title={c.name}
                      aria-label={c.name}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 text-zinc-950 stroke-[3]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </form>
        )}

        {sections.length === 0 ? (
          <div className="h-full min-h-[340px] flex items-center justify-center">
            <div className="max-w-sm w-full p-7 rounded-2xl studio-card text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#5ea881]/[0.12] border border-[#5ea881]/25 flex items-center justify-center text-[#71cf9d]">
                <ListTodo className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-zinc-100">
                  아직 할 일 섹션이 없습니다
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  카테고리별 섹션을 최대 {MAX_TODO_SECTIONS}개까지 만들어 바탕화면 대시보드를 구성해보세요.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddingSection(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 text-xs font-semibold transition-all cursor-pointer active:scale-[0.98]"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>첫 섹션 만들기</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTodoData(DEFAULT_TODO_DATA);
                    onNotify?.({ message: '샘플 할 일 목록을 불러왔습니다.', type: 'success' });
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-200 text-xs font-medium transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#71cf9d]" />
                  <span>샘플 불러오기</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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
                onUpdateColor={handleUpdateSectionColor}
                onDeleteSection={handleRequestDeleteSection}
                onAddItem={handleAddItem}
                onToggleItem={handleToggleItem}
                onCyclePriority={handleCycleItemPriority}
                onMoveItem={handleMoveItem}
                onDeleteItem={handleDeleteItem}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="섹션 삭제"
        description={
          deleteTarget
            ? `'${deleteTarget.title}' 섹션과 포함된 할 일 ${(deleteTarget.items || []).length}개를 모두 삭제하시겠습니까?`
            : ''
        }
        confirmLabel="섹션 삭제"
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDeleteSection}
      />

      <ConfirmModal
        isOpen={isSampleConfirmOpen}
        title="샘플 할 일 불러오기"
        description="현재 작성 중인 할 일 섹션과 항목들이 모두 샘플 데이터로 교체됩니다. 계속 진행하시겠습니까?"
        confirmLabel="샘플로 교체"
        tone="default"
        onClose={() => setIsSampleConfirmOpen(false)}
        onConfirm={() => {
          setTodoData(DEFAULT_TODO_DATA);
          onNotify?.({ message: '샘플 할 일 목록을 불러왔습니다.', type: 'success' });
        }}
      />
    </div>
  );
};
