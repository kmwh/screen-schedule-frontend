import React from 'react';
import { Calendar, CheckSquare, RotateCcw, CheckCircle2, Sparkles, Monitor, ChevronLeft, ChevronRight } from 'lucide-react';

export const Sidebar = ({
  activeMode,
  setActiveMode,
  onResetAll,
  isCollapsed,
  setIsCollapsed,
  lastSavedTime,
}) => {
  const menuItems = [
    {
      id: 'weekly',
      label: '1주 스케줄 바탕화면',
      desc: '월~일 주간 타임테이블',
      icon: Calendar,
      badge: 'Weekly',
    },
    {
      id: 'todo',
      label: '할 일 스케줄 바탕화면',
      desc: '카테고리별 목표 & Todo',
      icon: CheckSquare,
      badge: 'Tasks',
    },
  ];

  return (
    <aside
      className={`relative flex flex-col bg-[#121215] border-r border-[#27272a] transition-all duration-300 z-20 ${
        isCollapsed ? 'w-16' : 'w-[240px]'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-[#27272a]">
        {!isCollapsed ? (
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 flex-shrink-0">
              <Monitor className="w-4 h-4" />
            </div>
            <div className="truncate">
              <span className="font-bold text-sm tracking-tight text-white block">
                DeskCanvas
              </span>
              <span className="text-[10px] text-zinc-400 block font-medium">
                Wallpaper Studio
              </span>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 mx-auto rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Monitor className="w-4 h-4" />
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          title={isCollapsed ? '사이드바 펼치기' : '사이드바 접기'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {!isCollapsed && (
          <div className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            생성 모드 선택
          </div>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveMode(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30 font-medium'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate leading-tight">
                    {item.label}
                  </div>
                  <div className={`text-[10px] truncate mt-0.5 ${isActive ? 'text-blue-100' : 'text-zinc-400'}`}>
                    {item.desc}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Area: Auto-save status & Reset */}
      <div className="p-3 border-t border-[#27272a] space-y-2 bg-[#0d0d10]">
        {/* Auto-saved Indicator */}
        {!isCollapsed ? (
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <div className="text-[11px] font-medium leading-none">
              Auto-saved
              <span className="text-[9px] text-emerald-400/70 block mt-0.5">
                로컬 자동 저장 완료
              </span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center" title="Auto-saved: 로컬 자동 저장 완료">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
          </div>
        )}

        {/* Data Reset Button */}
        <button
          onClick={onResetAll}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 text-xs transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title="데이터 전체 초기화"
        >
          <RotateCcw className="w-3.5 h-3.5 flex-shrink-0" />
          {!isCollapsed && <span className="font-medium text-[11px]">데이터 전체 초기화</span>}
        </button>
      </div>
    </aside>
  );
};
