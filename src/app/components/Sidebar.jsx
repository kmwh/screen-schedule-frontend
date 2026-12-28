import React from 'react';
import {
  Calendar,
  CheckSquare,
  PanelLeftClose,
  PanelLeftOpen,
  LayoutTemplate,
  LogOut,
  RotateCcw,
  Cloud,
} from 'lucide-react';
import { GoogleLogoIcon } from '@/shared/components/GoogleLogoIcon';
import { useGoogleAuth } from '@/features/google-sync';

export const Sidebar = ({
  activeMode,
  setActiveMode,
  isCollapsed,
  setIsCollapsed,
  scheduleItemCount = 0,
  todoRemainingCount = 0,
  onOpenReset,
  onGoHome,
}) => {
  const { user, isLoggedIn, openAuthModal, logout, syncStatus, isSyncing, lastSavedTime } =
    useGoogleAuth();

  const menuItems = [
    {
      id: 'weekly',
      label: '1주 스케줄',
      shortcut: 'Alt+1',
      count: scheduleItemCount,
      icon: Calendar,
    },
    {
      id: 'todo',
      label: '할 일 관리',
      shortcut: 'Alt+2',
      count: todoRemainingCount,
      icon: CheckSquare,
    },
  ];

  const syncDotClass =
    isSyncing || syncStatus === 'saving'
      ? 'bg-sky-400 animate-pulse'
      : syncStatus === 'error'
      ? 'bg-rose-400'
      : 'bg-[#5ea881]';

  const syncLabel =
    isSyncing || syncStatus === 'saving'
      ? '동기화 중...'
      : syncStatus === 'error'
      ? '동기화 확인 필요'
      : lastSavedTime
      ? `동기화됨 · ${lastSavedTime}`
      : 'Google Drive 연동됨';

  return (
    <aside
      className={`relative flex flex-col bg-[#101115] border-r border-white/[0.06] transition-[width] duration-200 ease-out z-20 select-none flex-shrink-0 ${
        isCollapsed ? 'w-[60px]' : 'w-[228px]'
      }`}
    >
      {/* Brand Header */}
      <div className="h-[52px] flex items-center border-b border-white/[0.06] px-3">
        {!isCollapsed ? (
          <div className="w-full flex items-center justify-between gap-2">
            <a
              href="/"
              onClick={(e) => {
                if (!onGoHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onGoHome();
              }}
              className="flex items-center gap-2.5 min-w-0 group"
              title="홈(랜딩 페이지)으로 이동"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5ea881]/25 to-[#5ea881]/5 border border-[#5ea881]/35 flex items-center justify-center text-[#71cf9d] flex-shrink-0 studio-bevel transition-transform group-hover:scale-105">
                <LayoutTemplate className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-[13px] tracking-tight text-zinc-100 group-hover:text-white truncate">
                    DeskCanvas
                  </span>
                </div>
                <span className="block text-[9.5px] font-mono tracking-widest uppercase text-zinc-500 leading-none mt-0.5">
                  Studio
                </span>
              </div>
            </a>
            <button
              type="button"
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="사이드바 접기"
              aria-label="사이드바 접기"
            >
              <PanelLeftClose className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsCollapsed(false)}
            className="group w-9 h-9 mx-auto rounded-xl bg-gradient-to-br from-[#5ea881]/20 to-white/[0.03] hover:from-[#5ea881]/30 hover:to-white/[0.06] border border-white/[0.09] hover:border-[#5ea881]/40 flex items-center justify-center text-[#71cf9d] transition-all cursor-pointer studio-bevel"
            title="사이드바 펼치기"
            aria-label="사이드바 펼치기"
          >
            <LayoutTemplate className="w-4 h-4 block group-hover:hidden" />
            <PanelLeftOpen className="w-4 h-4 hidden group-hover:block text-[#71cf9d]" />
          </button>
        )}
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 py-3.5 px-2.5 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="px-2 pb-1.5 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
              워크스페이스
            </div>
          )}

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMode(item.id)}
                className={`relative w-full flex items-center gap-2.5 rounded-xl transition-all text-xs cursor-pointer ${
                  isCollapsed ? 'justify-center p-2.5' : 'px-2.5 py-2'
                } ${
                  isActive
                    ? 'bg-[#5ea881]/[0.13] text-zinc-100 font-medium border border-[#5ea881]/30 studio-bevel'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] border border-transparent'
                }`}
                title={isCollapsed ? `${item.label} (${item.shortcut})` : `${item.label} · ${item.shortcut}`}
              >
                {isActive && !isCollapsed && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r-full bg-[#71cf9d]" />
                )}
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-colors ${
                    isActive ? 'text-[#71cf9d]' : 'text-zinc-500'
                  }`}
                />
                {!isCollapsed && (
                  <>
                    <span className="truncate flex-1 text-left">{item.label}</span>
                    <span
                      className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-[#5ea881]/20 text-[#71cf9d]'
                          : 'bg-white/[0.04] text-zinc-500'
                      }`}
                    >
                      {item.count}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Workspace Utilities */}
        <div className="space-y-2 pt-3">
          {!isCollapsed && (
            <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1.5">
              <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                단축키
              </div>
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>모드 전환</span>
                <span className="flex items-center gap-1">
                  <kbd className="studio-kbd">Alt</kbd>
                  <kbd className="studio-kbd">1/2</kbd>
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>미리보기</span>
                <span className="flex items-center gap-1">
                  <kbd className="studio-kbd">Alt</kbd>
                  <kbd className="studio-kbd">P</kbd>
                </span>
              </div>
            </div>
          )}

          {onOpenReset && (
            <button
              type="button"
              onClick={onOpenReset}
              className={`w-full flex items-center gap-2 rounded-lg text-[11px] text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04] transition-colors cursor-pointer ${
                isCollapsed ? 'justify-center p-2' : 'px-2.5 py-1.5'
              }`}
              title="데이터 전체 초기화"
            >
              <RotateCcw className="w-3.5 h-3.5 flex-shrink-0" />
              {!isCollapsed && <span>데이터 초기화</span>}
            </button>
          )}
        </div>
      </nav>

      {/* Footer Area: Account & Cloud Sync */}
      <div className="p-2.5 border-t border-white/[0.06] bg-[#0c0d11]/80">
        {!isLoggedIn ? (
          !isCollapsed ? (
            <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-2">
              <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400">
                <Cloud className="w-3.5 h-3.5 text-[#5ea881] flex-shrink-0" />
                <span className="truncate">Drive 클라우드 자동 백업</span>
              </div>
              <button
                type="button"
                onClick={() => openAuthModal('sidebar')}
                className="w-full flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.09] text-zinc-100 text-xs font-medium transition-all studio-bevel active:scale-[0.98] cursor-pointer"
                title="Google 계정으로 로그인하여 deskcanvas 폴더 연동"
              >
                <GoogleLogoIcon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Google 로그인</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('sidebar')}
              className="w-9 h-9 mx-auto rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] flex items-center justify-center transition-colors cursor-pointer"
              title="Google 로그인하여 드라이브 자동 백업"
            >
              <GoogleLogoIcon className="w-4 h-4" />
            </button>
          )
        ) : !isCollapsed ? (
          <div className="p-2 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="relative flex-shrink-0">
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover border border-white/15"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#5ea881] text-zinc-950 font-bold text-[11px] flex items-center justify-center">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                )}
                <span
                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#101115] ${syncDotClass}`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-zinc-100 truncate leading-tight">
                  {user.name}
                </div>
                <div className="text-[10px] text-zinc-500 truncate mt-0.5 font-mono">
                  {syncLabel}
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer flex-shrink-0"
                title="로그아웃"
                aria-label="로그아웃"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={logout}
            className="relative w-9 h-9 mx-auto rounded-full flex items-center justify-center bg-white/[0.04] hover:bg-rose-500/15 border border-white/[0.08] hover:border-rose-500/30 transition-colors cursor-pointer"
            title={`${user.name} (${syncLabel}) - 클릭 시 로그아웃`}
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover"
              />
            ) : (
              <span className="text-[11px] font-bold text-[#71cf9d]">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </span>
            )}
            <span
              className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#101115] ${syncDotClass}`}
            />
          </button>
        )}
      </div>
    </aside>
  );
};
