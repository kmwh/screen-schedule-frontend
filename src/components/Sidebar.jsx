import React from 'react';
import {
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  LayoutTemplate,
  LogOut,
  Cloud,
} from 'lucide-react';
import { useGoogleAuth } from '../context/GoogleAuthContext';

export const Sidebar = ({
  activeMode,
  setActiveMode,
  isCollapsed,
  setIsCollapsed,
}) => {
  const {
    user,
    isLoggedIn,
    openAuthModal,
    logout,
  } = useGoogleAuth();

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
            {/* 평소에는 로고만 노출, 호버 시 우측 화살표로 전환되어 확장 버튼 역할 수행 */}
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

        {menuItems.map((item) => {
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
              {!isCollapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Area: User Account Info (Sync status moved exclusively to Main Editor) */}
      <div className="p-2.5 border-t border-white/[0.06] bg-[#0e0f12]/50">
        {!isLoggedIn ? (
          /* Not Logged In -> Google Login Button */
          !isCollapsed ? (
            <button
              onClick={() => openAuthModal('sidebar')}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-200 text-xs font-medium transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              title="Google 계정으로 로그인하여 deskcanvas 폴더 연동"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>구글 로그인</span>
            </button>
          ) : (
            <button
              onClick={() => openAuthModal('sidebar')}
              className="w-8 h-8 mx-auto rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              title="구글 로그인"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            </button>
          )
        ) : (
          /* Logged In -> User Account Card (Sync text removed per user request) */
          !isCollapsed ? (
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
                  <div className="text-xs font-medium text-zinc-200 truncate">
                    {user.name}
                  </div>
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
          )
        )}
      </div>
    </aside>
  );
};
