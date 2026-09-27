import React from 'react';
import { Edit3, Palette, Download, Sparkles, Loader2 } from 'lucide-react';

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
    weekly: {
      title: '1주 스케줄 바탕화면',
      desc: '월요일부터 일요일까지의 주간 일정을 시간표 형식으로 구성합니다.',
    },
    todo: {
      title: '할 일 스케줄 바탕화면',
      desc: '카테고리별 Todo와 주간 목표를 대시보드 형식으로 구성합니다.',
    },
  };

  const current = titles[activeMode] || titles.weekly;

  return (
    <header className="h-16 border-b border-[#27272a] bg-[#121215]/80 backdrop-blur-md px-6 flex items-center justify-between z-10">
      {/* Left: Mode Title */}
      <div className="flex items-center gap-3">
        <div>
          <h2 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            {current.title}
          </h2>
          <p className="text-[11px] text-zinc-400 hidden md:block">
            {current.desc}
          </p>
        </div>
      </div>

      {/* Center: Segmented Toggle Tabs */}
      <div className="flex items-center p-1 bg-zinc-900 border border-zinc-800 rounded-lg shadow-inner">
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
            activeTab === 'edit'
              ? 'bg-zinc-800 text-white shadow-sm'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>입력 / 편집</span>
        </button>

        <button
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
            activeTab === 'preview'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>바탕화면 꾸미기 & 미리보기</span>
        </button>
      </div>

      {/* Right: Export Wallpaper PNG Action */}
      <div className="flex items-center gap-2">
        <button
          onClick={onDownload}
          disabled={isExporting}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-xs transition-all shadow-md ${
            isExporting
              ? 'bg-zinc-700 text-zinc-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/25 active:scale-95'
          }`}
          title={`${resolutionWidth}x${resolutionHeight} 고해상도 PNG 파일 다운로드`}
        >
          {isExporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-blue-200" />
              <span>고해상도 렌더링 중...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-white" />
              <span className="font-semibold">배경화면 다운로드 (.png)</span>
              <span className="text-[10px] opacity-75 font-mono hidden sm:inline">
                {resolutionWidth}×{resolutionHeight}
              </span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
