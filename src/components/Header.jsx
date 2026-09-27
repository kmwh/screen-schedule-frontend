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
    <header className="h-14 border-b border-[#282a35] bg-[#141519] px-5 flex items-center justify-between z-10 select-none">
      {/* Left: Mode Title */}
      <div className="flex items-center gap-3">
        <h2 className="text-xs font-semibold text-[#dadde6] tracking-tight">
          {titles[activeMode] || '바탕화면 생성기'}
        </h2>
      </div>

      {/* Center: Minimalist Tab Switcher */}
      <div className="flex items-center p-0.5 bg-[#1b1c22] border border-[#292b36] rounded-md">
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs transition-all ${
            activeTab === 'edit'
              ? 'bg-[#282a35] text-[#edf0f7] font-medium border border-[#3a3d4c] shadow-sm'
              : 'text-[#8e92a2] hover:text-[#dadde6]'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>입력 / 편집</span>
        </button>

        <button
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs transition-all ${
            activeTab === 'preview'
              ? 'bg-[#282a35] text-[#edf0f7] font-medium border border-[#3a3d4c] shadow-sm'
              : 'text-[#8e92a2] hover:text-[#dadde6]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>미리보기 & 꾸미기</span>
        </button>
      </div>

      {/* Right: Export Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={onDownload}
          disabled={isExporting}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium text-xs transition-all ${
            isExporting
              ? 'bg-[#22242d] text-[#6e7281] cursor-not-allowed border border-[#313442]'
              : 'bg-[#dadde6] hover:bg-[#eff1f6] text-[#141519] font-semibold shadow-sm active:scale-[0.98]'
          }`}
          title={`${resolutionWidth} × ${resolutionHeight} 해상도 다운로드`}
        >
          {isExporting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#8e92a2]" />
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
