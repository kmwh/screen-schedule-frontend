import React, { useState } from 'react';
import { X, Cloud, AlertCircle, Loader2 } from 'lucide-react';
import { GoogleLogoIcon } from '@/shared/components/GoogleLogoIcon';
import { useGoogleAuth } from '../context/GoogleAuthContext';

export const GoogleAuthModal = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalReason,
    loginWithGoogle,
  } = useGoogleAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isAuthModalOpen) return null;

  const handleRealLogin = async () => {
    setErrorMsg('');
    try {
      setIsLoading(true);
      await loginWithGoogle();
    } catch (err) {
      console.error('Google login failed:', err);
      setErrorMsg(
        err.message ||
          '로그인에 실패했습니다. 승인된 출처(Origin: ' +
            window.location.origin +
            ')를 확인해주세요.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const getReasonText = () => {
    switch (authModalReason) {
      case 'save_schedule':
        return '스케줄을 구글 드라이브에 안전하게 저장하려면 로그인이 필요합니다.';
      case 'save_todo':
        return '할 일 목록을 구글 드라이브에 안전하게 저장하려면 로그인이 필요합니다.';
      case 'save':
        return '작성하신 데이터를 구글 드라이브에 저장하려면 로그인이 필요합니다.';
      case 'load':
        return '구글 드라이브에 저장된 데이터를 불러오려면 로그인이 필요합니다.';
      default:
        return '구글 계정을 연동하면 작성한 스케줄과 할 일을 구글 드라이브의 deskcanvas 폴더에 안전하게 백업 및 동기화할 수 있습니다.';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none">
      <div className="w-full max-w-md bg-[#131418] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between bg-[#101114]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
              <Cloud className="w-4 h-4 text-[#5ea881]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">
                구글 드라이브 연동 & 로그인
              </h3>
              <p className="text-[11px] text-zinc-500">
                deskcanvas 폴더 클라우드 백업 및 저장
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="p-3 rounded-lg bg-[#5ea881]/10 border border-[#5ea881]/25 flex items-start gap-2.5 text-xs text-zinc-200">
            <Cloud className="w-4 h-4 text-[#71cf9d] flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed">{getReasonText()}</div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/40 flex items-start gap-2 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
              <div className="leading-relaxed">{errorMsg}</div>
            </div>
          )}

          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={handleRealLogin}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-100 text-zinc-900 font-semibold text-xs flex items-center justify-center gap-2.5 shadow-md transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-zinc-600" />
                  <span>구글 인증 진행 중...</span>
                </>
              ) : (
                <>
                  <GoogleLogoIcon className="w-4 h-4" />
                  <span>Google 계정으로 로그인</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-white/[0.06] bg-[#101114] flex items-center justify-between text-[11px] text-zinc-500">
          <span>저장 위치: Google Drive ➔ `deskcanvas` 폴더</span>
          <button
            type="button"
            onClick={closeAuthModal}
            className="px-3 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 text-xs transition-colors border border-white/[0.06] cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
