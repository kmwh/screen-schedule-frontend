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
    <div className="flex-1 flex flex-col h-full bg-[#18191e] overflow-hidden select-none">
      {/* Action Toolbar */}
      <div className="px-5 py-3 border-b border-[#282a35] bg-[#141519] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddingSection(true)}
            disabled={sections.length >= 6}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm transition-all ${
              sections.length >= 6
                ? 'bg-[#22242d] text-[#6e7281] cursor-not-allowed border border-[#313442]'
                : 'bg-[#dadde6] hover:bg-[#eff1f6] text-[#141519]'
            }`}
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>섹션 추가</span>
          </button>

          <button
            onClick={handleLoadSample}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#8e92a2] hover:text-[#dadde6] hover:bg-[#1c1d24] text-xs transition-colors border border-[#292b36]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8e92a2]" />
            <span>샘플 불러오기</span>
          </button>

          <button
            onClick={handleClearCompleted}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#7d8191] hover:text-[#c2c5d2] hover:bg-[#1c1d24] text-xs transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>완료 항목 정리</span>
          </button>

          <span className="text-[#3b3e4c] mx-0.5">|</span>

          {/* 할 일 동기화 상태 및 즉시 저장 */}
          {!isLoggedIn ? (
            <button
              onClick={() => openAuthModal('save_todo')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#1f212c] hover:bg-[#282a38] text-[#a4a9bc] hover:text-[#dadde6] text-xs font-medium transition-all border border-[#34384c] shadow-xs group"
              title="구글 로그인 시 할 일 변경 사항이 드라이브에 자동으로 동기화됩니다."
            >
              <Lock className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
              <span>동기화 (로그인 필요)</span>
            </button>
          ) : (
            <button
              onClick={onSaveTodo}
              disabled={isSyncing}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all border shadow-xs ${
                isSyncing || syncStatus === 'saving'
                  ? 'bg-[#1b2535] text-[#93c5fd] border-[#2563eb]/40 cursor-wait'
                  : syncStatus === 'error'
                  ? 'bg-amber-950/30 text-amber-400 border-amber-600/40 hover:bg-amber-900/40 cursor-pointer'
                  : 'bg-[#16291e] hover:bg-[#1f3829] text-[#71cf9d] border-[#276743] cursor-pointer'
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
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#93c5fd]" />
                  <span>동기화 중...</span>
                </>
              ) : syncStatus === 'error' ? (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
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
            onClick={() => {
              if (!isLoggedIn) {
                openAuthModal('load');
              } else if (onLoadTodo) {
                onLoadTodo();
              }
            }}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[#8e92a2] hover:text-[#dadde6] hover:bg-[#1c1d24] text-xs transition-colors border border-[#292b36]"
            title={isLoggedIn ? '구글 드라이브에서 할 일 불러오기' : '구글 로그인 후 불러오기'}
          >
            {isLoggedIn ? (
              <CloudDownload className="w-3.5 h-3.5 text-[#73a2e6]" />
            ) : (
              <Lock className="w-3 h-3 text-[#6e7281]" />
            )}
            <span>불러오기</span>
          </button>
        </div>

        <div className="text-xs text-[#6e7281] font-mono">
          총 {sections.reduce((acc, s) => acc + (s.items?.length || 0), 0)}개 할 일
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5">
        {/* Modal for adding section */}
        {isAddingSection && (
          <div className="mb-5 p-3.5 rounded-lg bg-[#1f212a] border border-[#313444] shadow-xl max-w-lg">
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
                className="flex-1 px-3 py-1.5 text-xs bg-[#16171d] border border-[#292b36] rounded text-[#dadde6] focus:outline-none focus:border-[#4c5067]"
              />

              <div className="flex items-center gap-1">
                {COLOR_TAGS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setNewSectionColor(c.id)}
                    className={`w-4 h-4 rounded-full transition-all ${
                      newSectionColor === c.id ? 'ring-2 ring-white scale-110' : 'opacity-50 hover:opacity-80'
                    }`}
                    style={{ backgroundColor: c.dot }}
                  />
                ))}
              </div>

              <button
                onClick={() => setIsAddingSection(false)}
                className="px-2.5 py-1.5 text-xs text-[#8e92a2] hover:text-[#dadde6]"
              >
                취소
              </button>
              <button
                onClick={handleCreateSection}
                className="px-3 py-1.5 rounded bg-[#dadde6] text-[#141519] text-xs font-semibold hover:bg-[#eff1f6]"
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
                className="flex flex-col rounded-lg bg-[#1a1b22] border border-[#272936] shadow-sm overflow-hidden transition-colors hover:border-[#383b4c]"
              >
                {/* Section Header */}
                <div className="px-3.5 py-2.5 border-b border-[#272936] flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-1 mr-2">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: tag.dot }}
                    />
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => handleUpdateSectionTitle(section.id, e.target.value)}
                      className="text-xs font-semibold text-[#dadde6] bg-transparent border-b border-transparent hover:border-[#383b4c] focus:border-[#4c5067] px-1 py-0.5 rounded transition-colors w-full focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="text-[10px] font-mono text-[#6e7281]">
                      {completedCount}/{totalCount}
                    </span>
                    <button
                      onClick={() => handleDeleteSection(section.id)}
                      className="p-1 rounded text-[#6e7281] hover:text-rose-400 transition-colors"
                      title="섹션 삭제"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Quick Add Bar */}
                <div className="p-2 border-b border-[#232530] bg-[#16171d] flex items-center gap-1.5">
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
                    className="flex-1 px-2.5 py-1 rounded bg-[#1e2028] border border-[#292b36] text-xs text-[#dadde6] placeholder-[#626678] focus:outline-none focus:border-[#4c5067]"
                  />

                  <select
                    value={itemPriorities[section.id] || 'medium'}
                    onChange={(e) =>
                      setItemPriorities({
                        ...itemPriorities,
                        [section.id]: e.target.value,
                      })
                    }
                    className="px-1.5 py-1 rounded bg-[#1e2028] border border-[#292b36] text-[10px] text-[#8e92a2] focus:outline-none font-mono"
                    title="우선순위"
                  >
                    <option value="high">High</option>
                    <option value="medium">Med</option>
                    <option value="low">Low</option>
                  </select>

                  <button
                    onClick={() => handleAddItem(section.id)}
                    className="p-1 rounded bg-[#282a35] hover:bg-[#343746] text-[#dadde6] transition-colors"
                    title="추가"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Items List */}
                <div className="p-2 flex-1 flex flex-col gap-1 min-h-[140px] max-h-[340px] overflow-y-auto">
                  {section.items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-[#5a5d6e] text-[11px] py-6">
                      <span>할 일이 없습니다.</span>
                    </div>
                  ) : (
                    section.items.map((item, index) => (
                      <div
                        key={item.id}
                        className={`group flex items-center justify-between p-1.5 rounded transition-colors ${
                          item.completed
                            ? 'bg-[#141519]/40 opacity-40'
                            : 'hover:bg-[#232532]/60'
                        }`}
                      >
                        {/* Checkbox & text */}
                        <div className="flex items-start gap-2 flex-1 min-w-0 mr-1">
                          <button
                            type="button"
                            onClick={() => handleToggleItem(section.id, item.id)}
                            className={`w-3.5 h-3.5 rounded mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${
                              item.completed
                                ? 'bg-[#5ea881] text-[#121815]'
                                : 'border border-[#4a4e60] hover:border-[#7c8092] bg-transparent'
                            }`}
                          >
                            {item.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </button>

                          <span
                            className={`text-xs break-words leading-tight ${
                              item.completed
                                ? 'line-through text-[#6e7284]'
                                : 'text-[#dadde6]'
                            }`}
                          >
                            {item.text}
                          </span>
                        </div>

                        {/* Priority & Actions */}
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {item.priority && (
                            <span
                              className={`text-[9px] font-mono uppercase px-1 rounded ${
                                item.priority === 'high'
                                  ? 'text-rose-400'
                                  : item.priority === 'medium'
                                  ? 'text-amber-400'
                                  : 'text-[#6e7284]'
                              }`}
                            >
                              {item.priority[0].toUpperCase()}
                            </span>
                          )}

                          <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleMoveItem(section.id, index, -1)}
                              disabled={index === 0}
                              className="p-0.5 text-[#6e7281] hover:text-[#dadde6] disabled:opacity-20"
                            >
                              <ChevronUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleMoveItem(section.id, index, 1)}
                              disabled={index === section.items.length - 1}
                              className="p-0.5 text-[#6e7281] hover:text-[#dadde6] disabled:opacity-20"
                            >
                              <ChevronDown className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(section.id, item.id)}
                              className="p-0.5 text-[#6e7281] hover:text-rose-400 ml-0.5"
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
