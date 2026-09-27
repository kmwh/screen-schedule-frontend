import React, { useState } from 'react';
import { COLOR_TAGS, DEFAULT_TODO_DATA } from '../constants/defaults';
import {
  Plus,
  Trash2,
  Check,
  ChevronUp,
  ChevronDown,
  Sparkles,
  FolderPlus,
  CheckCircle2,
  CloudUpload,
  CloudDownload,
  Lock,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useGoogleAuth } from '../context/GoogleAuthContext';

export const TodoEditor = ({
  todoData,
  setTodoData,
  onSaveTodo,
  onLoadTodo,
}) => {
  const { isLoggedIn, openAuthModal, isSyncing, syncStatus, lastSavedTime } = useGoogleAuth();
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionColor, setNewSectionColor] = useState('blue');
  const [isAddingSection, setIsAddingSection] = useState(false);

  const [itemInputs, setItemInputs] = useState({});
  const [itemPriorities, setItemPriorities] = useState({});

  const sections = todoData.sections || [];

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
      return {
        ...sec,
        items: [...sec.items, newItem],
      };
    });

    setTodoData({ ...todoData, sections: updated });
    setItemInputs({ ...itemInputs, [sectionId]: '' });
  };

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

  const handleDeleteSection = (sectionId) => {
    if (window.confirm('이 섹션과 포함된 모든 할 일을 삭제하시겠습니까?')) {
      const updated = sections.filter((s) => s.id !== sectionId);
      setTodoData({ ...todoData, sections: updated });
    }
  };

  const handleUpdateSectionTitle = (sectionId, title) => {
    const updated = sections.map((sec) =>
      sec.id === sectionId ? { ...sec, title } : sec
    );
    setTodoData({ ...todoData, sections: updated });
  };

  const handleLoadSample = () => {
    setTodoData(DEFAULT_TODO_DATA);
  };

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
    <div className="flex-1 flex flex-col h-full bg-[#0e0f12] overflow-hidden select-none">
      {/* Action Toolbar */}
      <div className="px-5 py-3 border-b border-white/[0.06] bg-[#0e0f12] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAddingSection(true)}
            disabled={sections.length >= 6}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-all cursor-pointer ${
              sections.length >= 6
                ? 'bg-white/[0.04] text-zinc-500 cursor-not-allowed border border-white/[0.08]'
                : 'bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 active:scale-[0.98]'
            }`}
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>섹션 추가</span>
          </button>

          <button
            type="button"
            onClick={handleLoadSample}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] text-xs transition-colors border border-white/[0.08] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5ea881]" />
            <span>샘플 불러오기</span>
          </button>

          <button
            type="button"
            onClick={handleClearCompleted}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] text-xs transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>완료 항목 정리</span>
          </button>

          <span className="text-white/10 mx-0.5">|</span>

          {/* 할 일 동기화 상태 및 즉시 저장 */}
          {!isLoggedIn ? (
            <button
              type="button"
              onClick={() => openAuthModal('save_todo')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs font-medium transition-all border border-white/[0.08] shadow-xs group cursor-pointer"
              title="구글 로그인 시 할 일 변경 사항이 드라이브에 자동으로 동기화됩니다."
            >
              <Lock className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
              <span>동기화 (로그인 필요)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSaveTodo}
              disabled={isSyncing}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border shadow-xs cursor-pointer ${
                isSyncing || syncStatus === 'saving'
                  ? 'bg-blue-500/15 text-blue-300 border-blue-500/30 cursor-wait'
                  : syncStatus === 'error'
                  ? 'bg-rose-500/15 text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
                  : 'bg-[#5ea881]/15 hover:bg-[#5ea881]/25 text-[#71cf9d] border-[#5ea881]/40'
              }`}
              title={
                isSyncing || syncStatus === 'saving'
                  ? '구글 드라이브에 동기화 중입니다...'
                  : syncStatus === 'error'
                  ? '동기화에 실패했습니다. 클릭하여 다시 저장하세요.'
                  : `구글 드라이브 동기화 완료${lastSavedTime ? ` (${lastSavedTime})` : ''}. 클릭 시 지금 즉시 저장합니다.`
              }
            >
              {isSyncing || syncStatus === 'saving' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-300" />
                  <span>동기화 중...</span>
                </>
              ) : syncStatus === 'error' ? (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                  <span>동기화 실패</span>
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5ea881]" />
                  <span>동기화 완료</span>
                </>
              )}
            </button>
          )}

          {/* 구글 드라이브에서 불러오기 */}
          <button
            type="button"
            onClick={() => {
              if (!isLoggedIn) {
                openAuthModal('load');
              } else if (onLoadTodo) {
                onLoadTodo();
              }
            }}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] text-xs transition-colors border border-white/[0.08] cursor-pointer"
            title={isLoggedIn ? '구글 드라이브에서 할 일 불러오기' : '구글 로그인 후 불러오기'}
          >
            {isLoggedIn ? (
              <CloudDownload className="w-3.5 h-3.5 text-[#5ea881]" />
            ) : (
              <Lock className="w-3 h-3 text-zinc-500" />
            )}
            <span>불러오기</span>
          </button>
        </div>

        <div className="text-xs text-zinc-500 font-mono">
          총 {sections.reduce((acc, s) => acc + (s.items?.length || 0), 0)}개 할 일
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5">
        {/* Modal for adding section */}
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
                      newSectionColor === c.id ? 'ring-2 ring-white scale-110 shadow-xs' : 'opacity-40 hover:opacity-80'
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

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => {
            const tag = getTagData(section.color || 'blue');
            const totalCount = section.items?.length || 0;
            const completedCount = (section.items || []).filter((i) => i.completed).length;

            return (
              <div
                key={section.id}
                className="flex flex-col rounded-xl bg-[#111215] border border-white/[0.06] shadow-xs overflow-hidden transition-all hover:border-white/[0.12]"
              >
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
                      onChange={(e) => handleUpdateSectionTitle(section.id, e.target.value)}
                      className="text-xs font-semibold text-zinc-100 bg-transparent border-b border-transparent hover:border-white/10 focus:border-[#5ea881]/60 px-1 py-0.5 rounded transition-colors w-full focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="text-[10px] font-mono text-zinc-500">
                      {completedCount}/{totalCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteSection(section.id)}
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
                    value={itemInputs[section.id] || ''}
                    onChange={(e) =>
                      setItemInputs({ ...itemInputs, [section.id]: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddItem(section.id);
                    }}
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#5ea881]/60"
                  />

                  <select
                    value={itemPriorities[section.id] || 'medium'}
                    onChange={(e) =>
                      setItemPriorities({
                        ...itemPriorities,
                        [section.id]: e.target.value,
                      })
                    }
                    className="px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[10px] text-zinc-400 focus:outline-none font-mono"
                    title="우선순위"
                  >
                    <option value="high" className="bg-[#15161c] text-rose-400">High</option>
                    <option value="medium" className="bg-[#15161c] text-amber-400">Med</option>
                    <option value="low" className="bg-[#15161c] text-zinc-400">Low</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleAddItem(section.id)}
                    className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 transition-colors cursor-pointer"
                    title="추가"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Items List */}
                <div className="p-2 flex-1 flex flex-col gap-1 min-h-[140px] max-h-[340px] overflow-y-auto custom-scrollbar">
                  {section.items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 text-[11px] py-6">
                      <span>할 일이 없습니다.</span>
                    </div>
                  ) : (
                    section.items.map((item, index) => (
                      <div
                        key={item.id}
                        className={`group flex items-center justify-between p-2 rounded-lg transition-colors ${
                          item.completed
                            ? 'bg-white/[0.015] opacity-50'
                            : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        {/* Checkbox & text */}
                        <div className="flex items-start gap-2.5 flex-1 min-w-0 mr-1">
                          <button
                            type="button"
                            onClick={() => handleToggleItem(section.id, item.id)}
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
                              item.completed
                                ? 'line-through text-zinc-500'
                                : 'text-zinc-200'
                            }`}
                          >
                            {item.text}
                          </span>
                        </div>

                        {/* Priority & Actions */}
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
                              onClick={() => handleMoveItem(section.id, index, -1)}
                              disabled={index === 0}
                              className="p-1 text-zinc-500 hover:text-zinc-200 disabled:opacity-20 cursor-pointer"
                            >
                              <ChevronUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveItem(section.id, index, 1)}
                              disabled={index === section.items.length - 1}
                              className="p-1 text-zinc-500 hover:text-zinc-200 disabled:opacity-20 cursor-pointer"
                            >
                              <ChevronDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteItem(section.id, item.id)}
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
          })}
        </div>
      </div>
    </div>
  );
};
