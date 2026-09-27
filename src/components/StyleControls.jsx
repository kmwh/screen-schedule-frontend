import React from 'react';
import {
  RESOLUTIONS,
  GRADIENT_PRESETS,
} from '../constants/defaults';
import {
  Monitor,
  Palette,
  Sliders,
  Type,
  Layout,
  Sun,
  Moon,
  Check,
  Eye,
  Columns,
  Sparkles,
} from 'lucide-react';

export const StyleControls = ({
  mode,
  styleSettings,
  setStyleSettings,
}) => {
  const update = (patch) => {
    setStyleSettings({ ...styleSettings, ...patch });
  };

  // Quick Dark / Light switch
  const handleApplyTheme = (theme) => {
    if (theme === 'dark') {
      update({
        themeMode: 'dark',
        bgType: 'gradient',
        gradientPreset: 'midnight',
        bgColor: '#0b0f19',
        borderColor: 'rgba(255, 255, 255, 0.12)',
        glassOpacity: 75,
      });
    } else {
      update({
        themeMode: 'light',
        bgType: 'gradient',
        gradientPreset: 'minimal-light',
        bgColor: '#f8fafc',
        borderColor: 'rgba(0, 0, 0, 0.12)',
        glassOpacity: 85,
      });
    }
  };

  return (
    <div className="w-80 h-full bg-[#121215] border-r border-[#27272a] flex flex-col overflow-y-auto select-none">
      <div className="p-4 border-b border-[#27272a]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-blue-400" />
          스타일 커스텀 패널
        </h3>
        <p className="text-[11px] text-zinc-400 mt-0.5">
          실시간으로 바탕화면 시각 요소를 조정합니다.
        </p>
      </div>

      <div className="p-4 space-y-6 flex-1 text-xs">
        {/* 1. Canvas Resolution */}
        <div>
          <label className="font-semibold text-zinc-300 flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-zinc-400" />
              캔버스 해상도 (16:9)
            </span>
          </label>
          <div className="grid grid-cols-1 gap-1.5">
            {RESOLUTIONS.map((res) => {
              const isSelected =
                styleSettings.resolutionWidth === res.width &&
                styleSettings.resolutionHeight === res.height;
              return (
                <button
                  key={`${res.width}x${res.height}`}
                  onClick={() =>
                    update({
                      resolutionWidth: res.width,
                      resolutionHeight: res.height,
                    })
                  }
                  className={`w-full py-2 px-3 rounded-lg border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-500 text-white font-medium shadow-sm'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <div>
                    <span className="font-mono">{res.label}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-blue-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Quick Dark / Light Preset Switch */}
        <div>
          <label className="font-semibold text-zinc-300 flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              퀵 테마 프리셋
            </span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleApplyTheme('dark')}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg border transition-all ${
                styleSettings.themeMode === 'dark'
                  ? 'bg-zinc-800 border-blue-500 text-white shadow-sm'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-blue-400" />
              <span>미니멀 다크</span>
            </button>
            <button
              onClick={() => handleApplyTheme('light')}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg border transition-all ${
                styleSettings.themeMode === 'light'
                  ? 'bg-zinc-800 border-blue-500 text-white shadow-sm'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>모던 라이트</span>
            </button>
          </div>
        </div>

        {/* 3. Wallpaper Background Style */}
        <div>
          <label className="font-semibold text-zinc-300 flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-zinc-400" />
              전체 배경 스타일
            </span>
            <div className="flex rounded-md bg-zinc-900 p-0.5 border border-zinc-800 text-[10px]">
              <button
                onClick={() => update({ bgType: 'gradient' })}
                className={`px-2 py-0.5 rounded ${
                  styleSettings.bgType === 'gradient'
                    ? 'bg-zinc-800 text-white font-bold'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                그라데이션
              </button>
              <button
                onClick={() => update({ bgType: 'solid' })}
                className={`px-2 py-0.5 rounded ${
                  styleSettings.bgType === 'solid'
                    ? 'bg-zinc-800 text-white font-bold'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                단색
              </button>
            </div>
          </label>

          {styleSettings.bgType === 'gradient' ? (
            <div className="grid grid-cols-2 gap-2 mt-2">
              {GRADIENT_PRESETS.map((preset) => {
                const isSelected = styleSettings.gradientPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => update({ gradientPreset: preset.id })}
                    className={`relative rounded-lg h-12 p-1.5 flex flex-col justify-end text-left border transition-all overflow-hidden ${
                      isSelected
                        ? 'ring-2 ring-blue-500 border-transparent shadow-md'
                        : 'border-zinc-800 hover:border-zinc-600'
                    }`}
                    style={{ background: preset.css }}
                  >
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded backdrop-blur-md ${
                        preset.isDark ? 'bg-black/60 text-white' : 'bg-white/80 text-black'
                      }`}
                    >
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3 mt-2">
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={styleSettings.bgColor}
                  onChange={(e) => update({ bgColor: e.target.value })}
                  className="w-10 h-10 rounded cursor-pointer border border-zinc-700 bg-transparent p-0"
                />
                <input
                  type="text"
                  value={styleSettings.bgColor}
                  onChange={(e) => update({ bgColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white font-mono text-xs"
                />
              </div>

              {/* Quick solid color palette */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#09090b', '#0f172a', '#18181b', '#1e1b4b', '#064e3b', '#31102f', '#f8fafc', '#1c1917'].map(
                  (col) => (
                    <button
                      key={col}
                      onClick={() => update({ bgColor: col })}
                      className="w-6 h-6 rounded-full border border-white/20 transition-transform hover:scale-110"
                      style={{ backgroundColor: col }}
                    />
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* 4. Glassmorphism & Table Style */}
        <div className="space-y-3">
          <label className="font-semibold text-zinc-300 block">
            글래스모피즘 & 카드 스타일
          </label>

          {/* Blur slider */}
          <div>
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span>배경 블러 (Blur)</span>
              <span className="font-mono text-zinc-300">{styleSettings.glassBlur}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={styleSettings.glassBlur}
              onChange={(e) => update({ glassBlur: Number(e.target.value) })}
              className="w-full accent-blue-600 bg-zinc-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Opacity slider */}
          <div>
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span>카드 불투명도 (Opacity)</span>
              <span className="font-mono text-zinc-300">{styleSettings.glassOpacity}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={styleSettings.glassOpacity}
              onChange={(e) => update({ glassOpacity: Number(e.target.value) })}
              className="w-full accent-blue-600 bg-zinc-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Border thickness */}
          <div>
            <span className="text-zinc-400 block mb-1.5">테두리 두께</span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: '없음', val: 0 },
                { label: '1px 얇게', val: 1 },
                { label: '2px 강조', val: 2 },
              ].map((b) => (
                <button
                  key={b.val}
                  onClick={() => update({ borderWidth: b.val })}
                  className={`py-1.5 rounded-lg border text-center text-[11px] transition-all ${
                    styleSettings.borderWidth === b.val
                      ? 'bg-blue-600/20 border-blue-500 text-white font-medium'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius */}
          <div>
            <span className="text-zinc-400 block mb-1.5">모서리 둥글기</span>
            <div className="grid grid-cols-4 gap-1">
              {[
                { label: '각짐', val: 'none' },
                { label: '기본', val: 'md' },
                { label: '부드럽게', val: '2xl' },
                { label: '둥글게', val: '3xl' },
              ].map((r) => (
                <button
                  key={r.val}
                  onClick={() => update({ borderRadius: r.val })}
                  className={`py-1 rounded text-center text-[10px] border transition-all ${
                    styleSettings.borderRadius === r.val
                      ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div>
            <span className="text-zinc-400 block mb-1.5 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-zinc-400" />
              폰트 패밀리
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: '모던 고딕', val: 'gothic', font: 'Pretendard' },
                { label: '우아한 명조', val: 'serif', font: 'Noto Serif KR' },
                { label: '테크 모노', val: 'mono', font: 'Fira Code' },
                { label: '소프트 인터', val: 'rounded', font: 'Inter' },
              ].map((f) => (
                <button
                  key={f.val}
                  onClick={() => update({ fontFamily: f.val })}
                  className={`py-1.5 px-2 rounded-lg border text-left text-xs transition-all ${
                    styleSettings.fontFamily === f.val
                      ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5. Layout Alignment */}
        <div>
          <label className="font-semibold text-zinc-300 block mb-1.5 flex items-center gap-1.5">
            <Layout className="w-3.5 h-3.5 text-zinc-400" />
            화면 레이아웃 정렬
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: '좌측 정렬', val: 'left' },
              { label: '화면 중앙', val: 'center' },
              { label: '우측 정렬', val: 'right' },
            ].map((align) => (
              <button
                key={align.val}
                onClick={() => update({ layoutAlign: align.val })}
                className={`py-1.5 rounded-lg border text-center text-[11px] transition-all ${
                  styleSettings.layoutAlign === align.val
                    ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {align.label}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">
            *바탕화면 좌측에 아이콘이 많다면 '우측 정렬'이 유용합니다.
          </p>
        </div>

        {/* 6. Mode-specific Options */}
        {mode === 'todo' && (
          <div className="space-y-3 pt-2 border-t border-zinc-800">
            <label className="font-semibold text-zinc-300 block flex items-center gap-1.5">
              <Columns className="w-3.5 h-3.5 text-zinc-400" />
              할 일 레이아웃 옵션
            </label>

            {/* Todo Columns */}
            <div>
              <span className="text-zinc-400 block mb-1">그리드 열 개수</span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: '2열 배치', val: 2 },
                  { label: '3열 배치', val: 3 },
                  { label: '4열 배치', val: 4 },
                ].map((col) => (
                  <button
                    key={col.val}
                    onClick={() => update({ todoColumns: col.val })}
                    className={`py-1.5 rounded-lg border text-center text-[11px] transition-all ${
                      styleSettings.todoColumns === col.val
                        ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Completed Todo Style */}
            <div>
              <span className="text-zinc-400 block mb-1">완료 항목 표시 방식</span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: '취소선', val: 'strike' },
                  { label: '흐리게', val: 'dim' },
                  { label: '숨기기', val: 'hide' },
                ].map((st) => (
                  <button
                    key={st.val}
                    onClick={() => update({ completedStyle: st.val })}
                    className={`py-1.5 rounded-lg border text-center text-[11px] transition-all ${
                      styleSettings.completedStyle === st.val
                        ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 7. Wallpaper Header & Text Customization */}
        <div className="space-y-3 pt-2 border-t border-zinc-800">
          <label className="font-semibold text-zinc-300 block">
            바탕화면 헤더 텍스트
          </label>

          <div>
            <span className="text-zinc-400 block mb-1">메인 타이틀</span>
            <input
              type="text"
              value={styleSettings.wallpaperTitle}
              onChange={(e) => update({ wallpaperTitle: e.target.value })}
              className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-white text-xs"
              placeholder="예: WEEKLY SCHEDULE"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-zinc-400">서브 문구 / 명언</span>
              <label className="flex items-center gap-1.5 text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={styleSettings.showQuote}
                  onChange={(e) => update({ showQuote: e.target.checked })}
                  className="rounded accent-blue-600"
                />
                <span className="text-[10px]">표시</span>
              </label>
            </div>
            {styleSettings.showQuote && (
              <input
                type="text"
                value={styleSettings.quoteText}
                onChange={(e) => update({ quoteText: e.target.value })}
                className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-white text-xs"
                placeholder="예: The secret of getting ahead is getting started."
              />
            )}
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">디지털 시계 & 날짜 표시</span>
            <input
              type="checkbox"
              checked={styleSettings.showClock}
              onChange={(e) => update({ showClock: e.target.checked })}
              className="rounded accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
