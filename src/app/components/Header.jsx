import React from 'react';
import { PencilLine, Sparkles, Download, Loader2, Monitor } from 'lucide-react';

export const Header = ({
  activeMode,
  activeTab,
  setActiveTab,
  activeScheduleName,
  todoCompletedCount = 0,
  todoTotalCount = 0,
  onDownload,
  isExporting,
  resolutionWidth,
  resolutionHeight,
}) => {
  const modeLabel = activeMode === 'weekly' ? '1주 스케줄' : '할 일 관리';

  return (
    <header className="h-[52px] border-b border-white/[0.06] bg-[#0e0f13]/95 backdrop-blur-sm px-5 flex items-center justify-between gap-4 z-10 select-none flex-shrink-0">
      {/* Left: Workspace Breadcrumb Context */}
      <div className="flex items-center gap-2 min-w-0">
        <h2 className="text-[13px] font-semibold text-zinc-100 tracking-tight whitespace-nowrap">
          {modeLabel}
        </h2>
        <span className="text-zinc-700 hidden sm:inline">/</span>
        {activeMode === 'weekly' && activeScheduleName ? (
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] text-zinc-400 truncate max-w-[160px]">
            {activeScheduleName}
          </span>
        ) : activeMode === 'todo' ? (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] text-zinc-400 font-mono tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5ea881]" />
            <span>
              완료 {todoCompletedCount}/{todoTotalCount}
            </span>
          </span>
        ) : null}
      </div>

      {/* Center: Linear / Figma Segmented Mode Switcher */}
      <div
        className="flex items-center p-1 bg-[#14161c] border border-white/[0.07] rounded-xl studio-bevel"
        role="tablist"
        aria-label="작업 뷰 전환"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'edit'}
          onClick={() => setActiveTab('edit')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
            activeTab === 'edit'
              ? 'bg-white/[0.09] text-white font-medium border border-white/[0.11] shadow-sm studio-bevel'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
          title="데이터 입력 및 편집 (Alt+P)"
        >
          <PencilLine className="w-3.5 h-3.5" />
          <span>입력 / 편집</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'preview'}
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
            activeTab === 'preview'
              ? 'bg-[#5ea881]/[0.18] text-[#84dfb0] font-medium border border-[#5ea881]/35 shadow-sm studio-bevel'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
          title="배경화면 스타일 커스텀 및 실시간 미리보기 (Alt+P)"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>미리보기 & 꾸미기</span>
        </button>
      </div>

      {/* Right: Resolution Pill + Export CTA */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-[11px] font-mono tabular-nums text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
          title="미리보기에서 해상도 및 레이아웃 변경"
        >
          <Monitor className="w-3 h-3 text-zinc-500" />
          <span>
            {resolutionWidth}×{resolutionHeight}
          </span>
        </button>

        <button
          type="button"
          onClick={onDownload}
          disabled={isExporting}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
            isExporting
              ? 'bg-white/[0.05] text-zinc-400 cursor-not-allowed border border-white/[0.08]'
              : 'bg-gradient-to-b from-[#69b88e] to-[#549a75] hover:from-[#76c69c] hover:to-[#5ea881] text-zinc-950 font-semibold shadow-sm shadow-[#5ea881]/20 border border-[#8ce0b3]/30 active:scale-[0.98]'
          }`}
          title={`${resolutionWidth} × ${resolutionHeight} 고해상도 PNG 바탕화면 저장`}
        >
          {isExporting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-300" />
              <span>내보내는 중...</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5 stroke-[2.25]" />
              <span>바탕화면 다운로드</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
