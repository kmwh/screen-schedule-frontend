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
    isSyncing,
    syncStatus,
    lastSavedTime,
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

      {/* Footer Area: Replaced Local Save & Reset with Google Login/Account */}
      <div className="p-2.5 border-t border-[#282a35] bg-[#111215]">
        {!isLoggedIn ? (
          /* Not Logged In -> Google Login Button */
          !isCollapsed ? (
            <button
              onClick={() => openAuthModal('sidebar')}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#22242f] hover:bg-[#2b2e3e] border border-[#34384a] text-[#edf0f7] text-xs font-semibold transition-all shadow-xs active:scale-[0.98]"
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
              className="w-8 h-8 mx-auto rounded-lg bg-[#22242f] hover:bg-[#2b2e3e] border border-[#34384a] flex items-center justify-center transition-colors shadow-xs"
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
          /* Logged In -> User Account Card */
          !isCollapsed ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#5ea881] text-[#121815] font-bold text-[11px] flex items-center justify-center flex-shrink-0">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#f0f2f7] truncate">
                    {user.name}
                  </div>
                  {isSyncing || syncStatus === 'saving' ? (
                    <div className="text-[10px] text-[#73a2e6] flex items-center gap-1 font-mono truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#73a2e6] animate-pulse" />
                      <span>드라이브 동기화 중...</span>
                    </div>
                  ) : syncStatus === 'error' ? (
                    <div className="text-[10px] text-amber-400 flex items-center gap-1 font-mono truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>동기화 재시도 대기</span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-[#71cf9d] flex items-center gap-1 font-mono truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5ea881]" />
                      <span>{lastSavedTime ? `자동 동기화됨 (${lastSavedTime})` : '자동 동기화 활성'}</span>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={logout}
                className="w-full flex items-center justify-center gap-1.5 py-1 px-2 rounded-md bg-[#181a20] hover:bg-[#281e22] text-[#8e92a2] hover:text-red-400 text-[11px] transition-colors border border-[#272a38]"
              >
                <LogOut className="w-3 h-3" />
                <span>로그아웃</span>
              </button>
            </div>
          ) : (
            <button
              onClick={logout}
              className="w-8 h-8 mx-auto rounded-full relative flex items-center justify-center bg-[#21232b] hover:bg-red-950/40 border border-[#313442] hover:border-red-800/50 transition-colors"
              title={
                isSyncing
                  ? '구글 드라이브 동기화 중...'
                  : `${user.name} (${lastSavedTime ? `자동 동기화됨 ${lastSavedTime}` : '자동 동기화됨'} - 클릭 시 로그아웃)`
              }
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
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-[#111215] ${
                  isSyncing ? 'bg-blue-400 animate-pulse' : 'bg-[#5ea881]'
                }`}
              />
            </button>
          )
        )}
      </div>
    </aside>
  );
};
