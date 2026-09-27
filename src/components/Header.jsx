import React from 'react';
import { Edit3, Eye, Download, Loader2 } from 'lucide-react';

export const Header = ({
  activeMode,
  activeTab,
  setActiveTab,
  onDownload,
  isExporting,
  resolutionWidth,
  resolutionHeight,
}) => {
  const titles = {
    weekly: '1주 스케줄',
    todo: '할 일 관리',
  };

  return (
    <header className="h-14 border-b border-white/[0.08] bg-[#0e0f12] px-5 flex items-center justify-between z-10 select-none">
      {/* Left: Mode Title */}
      <div className="flex items-center gap-3">
        <h2 className="text-xs font-semibold text-zinc-100 tracking-tight">
          {titles[activeMode] || '바탕화면 생성기'}
        </h2>
      </div>

      {/* Center: Minimalist Tab Switcher */}
      <div className="flex items-center p-1 bg-white/[0.03] border border-white/[0.06] rounded-lg">
        <button
          type="button"
          onClick={() => setActiveTab('edit')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-all cursor-pointer ${
            activeTab === 'edit'
              ? 'bg-white/[0.08] text-white font-medium border border-white/[0.1] shadow-xs'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>입력 / 편집</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-all cursor-pointer ${
            activeTab === 'preview'
              ? 'bg-white/[0.08] text-white font-medium border border-white/[0.1] shadow-xs'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>미리보기 & 꾸미기</span>
        </button>
      </div>

      {/* Right: Export Button */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onDownload}
          disabled={isExporting}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
            isExporting
              ? 'bg-white/[0.04] text-zinc-500 cursor-not-allowed border border-white/[0.08]'
              : 'bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 font-semibold shadow-xs active:scale-[0.98]'
          }`}
          title={`${resolutionWidth} × ${resolutionHeight} 해상도 다운로드`}
        >
          {isExporting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-400" />
              <span>내보내는 중...</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>바탕화면 다운로드</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
