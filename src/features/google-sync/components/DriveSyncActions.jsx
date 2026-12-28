import React from 'react';
import { CloudDownload, Cloud, Lock, Loader2, Check, AlertCircle } from 'lucide-react';
import { useGoogleAuth } from '../context/GoogleAuthContext';

/**
 * Shared toolbar action group for Google Drive sync status, manual save, and load.
 */
export const DriveSyncActions = ({
  authReason = 'save',
  subjectLabel = '데이터',
  onSave,
  onLoad,
}) => {
  const { isLoggedIn, openAuthModal, isSyncing, syncStatus, lastSavedTime } = useGoogleAuth();

  return (
    <div className="inline-flex items-center rounded-lg bg-[#14161c] border border-white/[0.07] p-0.5">
      {!isLoggedIn ? (
        <button
          type="button"
          onClick={() => openAuthModal(authReason)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-zinc-300 hover:text-white hover:bg-white/[0.06] text-xs font-medium transition-colors group cursor-pointer"
          title={`구글 로그인 시 ${subjectLabel} 변경 사항이 드라이브에 자동으로 동기화됩니다.`}
        >
          <Cloud className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
          <span>드라이브 연동</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onSave}
          disabled={isSyncing}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
            isSyncing || syncStatus === 'saving'
              ? 'bg-sky-500/15 text-sky-300 cursor-wait'
              : syncStatus === 'error'
              ? 'bg-rose-500/15 text-rose-300 hover:bg-rose-500/20'
              : 'bg-[#5ea881]/15 hover:bg-[#5ea881]/25 text-[#84dfb0]'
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
              <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-300" />
              <span>동기화 중</span>
            </>
          ) : syncStatus === 'error' ? (
            <>
              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
              <span>동기화 실패</span>
            </>
          ) : (
            <>
              <Check className="w-3.5 h-3.5 text-[#71cf9d]" />
              <span>동기화 완료</span>
              {lastSavedTime && (
                <span className="hidden lg:inline text-[10px] font-mono opacity-75">
                  {lastSavedTime}
                </span>
              )}
            </>
          )}
        </button>
      )}

      <div className="w-px h-3.5 bg-white/[0.08] mx-0.5" />

      <button
        type="button"
        onClick={() => {
          if (!isLoggedIn) {
            openAuthModal('load');
          } else if (onLoad) {
            onLoad();
          }
        }}
        disabled={isSyncing}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] text-xs transition-colors cursor-pointer"
        title={isLoggedIn ? `구글 드라이브에서 ${subjectLabel} 불러오기` : '구글 로그인 후 불러오기'}
      >
        {isLoggedIn ? (
          <CloudDownload className="w-3.5 h-3.5 text-[#71cf9d]" />
        ) : (
          <Lock className="w-3 h-3 text-zinc-500" />
        )}
        <span>불러오기</span>
      </button>
    </div>
  );
};
