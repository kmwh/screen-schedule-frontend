import React, { useState, useEffect } from 'react';
import { X, Cloud, AlertCircle, Loader2, ShieldCheck, RefreshCw, Laptop } from 'lucide-react';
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

  useEffect(() => {
    if (!isAuthModalOpen) return;
    setErrorMsg('');
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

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
        return '구글 계정을 연동하면 스케줄·할 일·스타일 설정이 내 Google Drive의 deskcanvas 폴더에 안전하게 자동 백업됩니다.';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none animate-studio-fade"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-md bg-[#13151a] border border-white/[0.1] rounded-2xl shadow-2xl studio-bevel overflow-hidden flex flex-col animate-studio-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between bg-[#101216]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
              <Cloud className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-[13.5px] font-semibold text-zinc-100 leading-tight">
                Google Drive 클라우드 연동
              </h3>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                deskcanvas 전용 폴더 백업 및 기기 간 동기화
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="닫기"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="p-3 rounded-xl bg-[#5ea881]/10 border border-[#5ea881]/25 flex items-start gap-2.5 text-xs text-zinc-200">
            <Cloud className="w-4 h-4 text-[#71cf9d] flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed">{getReasonText()}</div>
          </div>

          <div className="grid grid-cols-1 gap-2 text-[11.5px] text-zinc-400">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <RefreshCw className="w-3.5 h-3.5 text-[#71cf9d] flex-shrink-0" />
              <span>편집할 때마다 변경 사항을 자동으로 드라이브에 백업</span>
            </div>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <Laptop className="w-3.5 h-3.5 text-[#71cf9d] flex-shrink-0" />
              <span>다른 브라우저나 PC에서도 클릭 한 번으로 설정 복원</span>
            </div>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#71cf9d] flex-shrink-0" />
              <span>DeskCanvas가 생성한 파일에만 최소 권한(drive.file)으로 접근</span>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/[0.12] border border-rose-500/35 flex items-start gap-2 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
              <div className="leading-relaxed">{errorMsg}</div>
            </div>
          )}

          <div className="pt-1">
            <button
              type="button"
              onClick={handleRealLogin}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-100 text-zinc-900 font-semibold text-xs flex items-center justify-center gap-2.5 shadow-md transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-zinc-600" />
                  <span>구글 인증 진행 중...</span>
                </>
              ) : (
                <>
                  <GoogleLogoIcon className="w-4 h-4" />
                  <span>Google 계정으로 계속하기</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-white/[0.06] bg-[#101216] flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-mono text-[10.5px]">Google Drive / deskcanvas</span>
          <button
            type="button"
            onClick={closeAuthModal}
            className="px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 text-xs transition-colors border border-white/[0.07] cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
