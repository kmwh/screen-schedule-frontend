import React from 'react';
import {
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  LayoutTemplate,
  LogOut,
} from 'lucide-react';
import { GoogleLogoIcon } from '@/shared/components/GoogleLogoIcon';
import { useGoogleAuth } from '@/features/google-sync';

const MENU_ITEMS = [
  { id: 'weekly', label: '1주 스케줄', icon: Calendar },
  { id: 'todo', label: '할 일 관리', icon: CheckSquare },
];

export const Sidebar = ({
  activeMode,
  setActiveMode,
  isCollapsed,
  setIsCollapsed,
}) => {
  const { user, isLoggedIn, openAuthModal, logout } = useGoogleAuth();

  return (
    <aside
      className={`relative flex flex-col bg-[#101114] border-r border-white/[0.06] transition-all duration-200 z-20 select-none ${
        isCollapsed ? 'w-14' : 'w-[220px]'
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 flex items-center border-b border-white/[0.06] px-3.5">
        {!isCollapsed ? (
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-6 h-6 rounded-md bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 flex-shrink-0">
                <LayoutTemplate className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-xs tracking-tight text-zinc-200 truncate">
                DeskCanvas
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCollapsed(true)}
              className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="사이드바 접기"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsCollapsed(false)}
            className="group w-8 h-8 mx-auto rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.15] flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer shadow-xs"
            title="사이드바 펼치기"
          >
            <LayoutTemplate className="w-4 h-4 block group-hover:hidden transition-all text-zinc-300" />
            <ChevronRight className="w-4 h-4 hidden group-hover:block transition-all text-[#5ea881]" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-3 px-2 space-y-1">
        {!isCollapsed && (
          <div className="px-2 pb-1.5 text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
            모드
          </div>
        )}

        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveMode(item.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all text-xs cursor-pointer ${
                isActive
                  ? 'bg-[#5ea881]/15 text-[#71cf9d] font-medium border border-[#5ea881]/30 shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] border border-transparent'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#71cf9d]' : 'text-zinc-500'}`} />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </div>

      {/* Footer Area: User Account */}
      <div className="p-2.5 border-t border-white/[0.06] bg-[#0e0f12]/50">
        {!isLoggedIn ? (
          !isCollapsed ? (
            <button
              onClick={() => openAuthModal('sidebar')}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-200 text-xs font-medium transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              title="Google 계정으로 로그인하여 deskcanvas 폴더 연동"
            >
              <GoogleLogoIcon className="w-3.5 h-3.5 flex-shrink-0" />
              <span>구글 로그인</span>
            </button>
          ) : (
            <button
              onClick={() => openAuthModal('sidebar')}
              className="w-8 h-8 mx-auto rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              title="구글 로그인"
            >
              <GoogleLogoIcon className="w-4 h-4" />
            </button>
          )
        ) : !isCollapsed ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-1">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover flex-shrink-0 border border-white/10"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-[#5ea881] text-zinc-950 font-bold text-[11px] flex items-center justify-center flex-shrink-0">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-zinc-200 truncate">{user.name}</div>
                <div className="text-[10px] text-zinc-500 truncate font-mono">
                  {user.email || 'Google 연동됨'}
                </div>
              </div>
            </div>

            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-1.5 py-1 px-2 rounded-md bg-white/[0.03] hover:bg-rose-500/10 text-zinc-400 hover:text-rose-400 text-[11px] transition-colors border border-white/[0.06] hover:border-rose-500/20 cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>로그아웃</span>
            </button>
          </div>
        ) : (
          <button
            onClick={logout}
            className="w-8 h-8 mx-auto rounded-full flex items-center justify-center bg-white/[0.04] hover:bg-rose-500/15 border border-white/[0.08] hover:border-rose-500/30 transition-colors cursor-pointer"
            title={`${user.name} (${user.email || '구글 연동됨'}) - 클릭 시 로그아웃`}
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="w-6 h-6 rounded-full object-cover"
              />
            ) : (
              <span className="text-[11px] font-bold text-[#5ea881]">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </span>
            )}
          </button>
        )}
      </div>
    </aside>
  );
};
