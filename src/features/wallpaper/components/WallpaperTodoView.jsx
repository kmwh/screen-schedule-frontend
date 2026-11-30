import React from 'react';
import { Check } from 'lucide-react';
import { getTagData } from '@/shared/constants/colors';

export const WallpaperTodoView = ({
  todoData,
  todoColumns,
  completedStyle,
  showCategoryHeader,
  showPriorityBadge,
  isCardDark,
  baseScale,
}) => {
  return (
    <div className="flex-1 min-h-0 flex flex-col p-4 overflow-hidden">
      <div
        className={`grid gap-3 h-full min-h-0 ${
          todoColumns === 2
            ? 'grid-cols-2'
            : todoColumns === 3
            ? 'grid-cols-3'
            : 'grid-cols-4'
        }`}
      >
        {(todoData.sections || []).map((section) => {
          const tag = getTagData(section.color || 'blue');
          const visibleItems = (section.items || []).filter((item) => {
            if (completedStyle === 'hide' && item.completed) return false;
            return true;
          });

          return (
            <div
              key={section.id}
              className={`flex flex-col rounded-lg p-3 overflow-hidden border ${
                isCardDark
                  ? 'bg-white/[0.025] border-white/[0.05]'
                  : 'bg-black/[0.02] border-black/[0.05]'
              }`}
            >
              {showCategoryHeader && (
                <div
                  className={`flex items-center justify-between pb-2 mb-1.5 border-b flex-shrink-0 ${
                    isCardDark ? 'border-white/[0.05]' : 'border-black/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: tag.dot }}
                    />
                    <h3
                      className={`font-semibold ${
                        isCardDark ? 'text-[#d8dbe4]' : 'text-[#282b33]'
                      }`}
                      style={{ fontSize: `${Math.max(12, Math.round(13 * baseScale))}px` }}
                    >
                      {section.title}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-[10px] ${
                      isCardDark ? 'text-[#888d9e]' : 'text-[#6e7484]'
                    }`}
                    style={{ fontSize: `${Math.max(9, Math.round(10 * baseScale))}px` }}
                  >
                    {visibleItems.filter((i) => !i.completed).length}개
                  </span>
                </div>
              )}

              <div className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto">
                {visibleItems.length === 0 ? (
                  <div
                    className={`flex-1 flex items-center justify-center text-xs ${
                      isCardDark ? 'text-zinc-600/40' : 'text-zinc-400/50'
                    }`}
                  >
                    -
                  </div>
                ) : (
                  visibleItems.map((item) => {
                    const isDimmed = item.completed && completedStyle === 'dim';
                    const isStriked = item.completed && completedStyle === 'strike';

                    return (
                      <div
                        key={item.id}
                        className={`flex items-start gap-2 p-1.5 rounded transition-all flex-shrink-0 ${
                          item.completed
                            ? isDimmed
                              ? 'opacity-30'
                              : 'opacity-50'
                            : isCardDark
                            ? 'bg-white/[0.045] border border-white/[0.06]'
                            : 'bg-white/75 border border-black/[0.05] shadow-xs'
                        }`}
                      >
                        <div
                          className={`rounded mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${
                            item.completed
                              ? isCardDark
                                ? 'bg-[#5ea881] text-[#121815]'
                                : 'bg-[#5e8072] text-white'
                              : isCardDark
                              ? 'border border-[#555a6a] bg-transparent'
                              : 'border border-[#9da2b2] bg-white/60'
                          }`}
                          style={{
                            width: `${Math.max(14, Math.round(14 * baseScale))}px`,
                            height: `${Math.max(14, Math.round(14 * baseScale))}px`,
                          }}
                        >
                          {item.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div
                            className={`leading-snug break-words ${
                              item.completed
                                ? isStriked
                                  ? isCardDark
                                    ? 'line-through text-[#7c808f]'
                                    : 'line-through text-[#8a90a0]'
                                  : isCardDark
                                  ? 'text-[#8a8f9f]'
                                  : 'text-[#6e7484]'
                                : isCardDark
                                ? 'text-[#dce0ea]'
                                : 'text-[#282b33]'
                            }`}
                            style={{ fontSize: `${Math.max(10.5, Math.round(11.5 * baseScale))}px` }}
                          >
                            {item.text}
                          </div>
                        </div>

                        {showPriorityBadge && item.priority && (
                          <span
                            className={`font-mono uppercase flex-shrink-0 ${
                              item.priority === 'high'
                                ? isCardDark
                                  ? 'text-[#e07a7a]'
                                  : 'text-[#c25050]'
                                : item.priority === 'medium'
                                ? isCardDark
                                  ? 'text-[#dfa658]'
                                  : 'text-[#b8782a]'
                                : isCardDark
                                ? 'text-[#7e8596]'
                                : 'text-[#828898]'
                            }`}
                            style={{ fontSize: `${Math.max(8, Math.round(8.5 * baseScale))}px` }}
                          >
                            {item.priority[0].toUpperCase()}
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
