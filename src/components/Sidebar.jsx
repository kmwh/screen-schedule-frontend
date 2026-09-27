import React from 'react';
import { Calendar, CheckSquare, RotateCcw, ChevronLeft, ChevronRight, LayoutTemplate } from 'lucide-react';

export const Sidebar = ({
  activeMode,
  setActiveMode,
  onResetAll,
  isCollapsed,
  setIsCollapsed,
}) => {
  const menuItems = [
    {
      id: 'weekly',
      label: '1주 스케줄',
      icon: Calendar,
    },
    {
      id: 'todo',
      label: '할 일 관리',
      icon: CheckSquare,
    },
  ];

  return (
    <aside
      className={`relative flex flex-col bg-[#141519] border-r border-[#282a35] transition-all duration-200 z-20 select-none ${
        isCollapsed ? 'w-14' : 'w-[220px]'
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 flex items-center justify-between px-3.5 border-b border-[#282a35]">
        {!isCollapsed ? (
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-6 h-6 rounded-md bg-[#21232b] border border-[#313340] flex items-center justify-center text-[#cfd3e0] flex-shrink-0">
              <LayoutTemplate className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-xs tracking-tight text-[#dadde6] truncate">
              DeskCanvas
            </span>
          </div>
        ) : (
          <div className="w-6 h-6 mx-auto rounded-md bg-[#21232b] border border-[#313340] flex items-center justify-center text-[#cfd3e0]">
            <LayoutTemplate className="w-3.5 h-3.5" />
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded text-[#7d8191] hover:text-[#dadde6] hover:bg-[#1c1d24] transition-colors"
          title={isCollapsed ? '사이드바 펼치기' : '사이드바 접기'}
        >
          {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-3 px-2 space-y-1">
        {!isCollapsed && (
          <div className="px-2 pb-1.5 text-[10px] font-medium tracking-wider text-[#7d8191] uppercase">
            모드
          </div>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveMode(item.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors text-xs ${
                isActive
                  ? 'bg-[#232530] text-[#edf0f7] font-medium border border-[#333646] shadow-sm'
                  : 'text-[#8e92a2] hover:text-[#dadde6] hover:bg-[#1c1d24]'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#edf0f7]' : 'text-[#8e92a2]'}`} />
              {!isCollapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Area */}
      <div className="p-2.5 border-t border-[#282a35] space-y-1.5 bg-[#111215]">
        {/* Subtle Auto-save indicator */}
        {!isCollapsed ? (
          <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] text-[#8e92a2] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            <span>자동 저장됨</span>
          </div>
        ) : (
          <div className="flex justify-center py-1" title="자동 저장됨">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </div>
        )}

        {/* Reset Button */}
        <button
          onClick={onResetAll}
          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-[#7d8191] hover:text-[#c2c5d2] hover:bg-[#1c1d24] text-xs transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title="데이터 전체 초기화"
        >
          <RotateCcw className="w-3.5 h-3.5 flex-shrink-0" />
          {!isCollapsed && <span className="text-[11px]">전체 초기화</span>}
        </button>
      </div>
    </aside>
  );
};
