import React, { useState } from 'react';
import {
  RESOLUTIONS,
  GRADIENT_PRESETS,
  WIDGET_LAYOUT_PRESETS,
  EYE_COMFORT_BG_COLORS,
  EYE_COMFORT_CARD_COLORS,
} from '../constants/defaults';
import { isDarkColor, isValidHex } from '../utils/colorUtils';
import {
  Sliders,
  Sun,
  Moon,
  Maximize2,
  Move,
  LayoutGrid,
  Palette,
  CreditCard,
  Type,
  Sparkles,
  Check,
  ChevronDown,
  Layers,
} from 'lucide-react';

// Reusable Collapsible Section Card
const SectionCard = ({ title, icon: Icon, defaultOpen = true, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors cursor-pointer select-none"
      >
        <span className="flex items-center gap-2 text-xs font-medium text-zinc-200">
          <Icon className="w-3.5 h-3.5 text-[#5ea881]" />
          <span>{title}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-zinc-300' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-3.5 pb-3.5 pt-1 space-y-3.5 border-t border-white/[0.04]">
          {children}
        </div>
      )}
    </div>
  );
};

export const StyleControls = ({
  mode,
  styleSettings,
  setStyleSettings,
}) => {
  const update = (patch) => {
    setStyleSettings({ ...styleSettings, ...patch });
  };

  const handleApplyTheme = (theme) => {
    if (theme === 'dark') {
      update({
        themeMode: 'dark',
        bgType: 'solid',
        bgColor: '#1b2621',
        cardBgColor: '#16211c',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        cardOpacity: 75,
        glassOpacity: 75,
      });
    } else {
      update({
        themeMode: 'light',
        bgType: 'solid',
        bgColor: '#f4efe6',
        cardBgColor: '#fdfbf7',
        borderColor: 'rgba(0, 0, 0, 0.07)',
        cardOpacity: 85,
        glassOpacity: 85,
      });
    }
  };

  const isTitleOn = styleSettings.showTitle ?? true;
  const isSubtitleOn =
    styleSettings.showSubtitle ?? styleSettings.showQuote ?? true;

  // Selected preset color labels
  const selectedBgColorObj = EYE_COMFORT_BG_COLORS.find(
    (c) => c.hex.toLowerCase() === (styleSettings.bgColor || '').toLowerCase()
  );
  const selectedCardColorObj = EYE_COMFORT_CARD_COLORS.find(
    (c) => c.hex.toLowerCase() === (styleSettings.cardBgColor || '').toLowerCase()
  );

  return (
    <div className="w-80 h-full bg-[#111215] border-r border-white/[0.08] flex flex-col overflow-y-auto select-none text-xs custom-scrollbar">
      {/* Sticky Header */}
      <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between bg-[#111215]/90 backdrop-blur-xs sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
            <Sliders className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100 text-xs leading-none">스타일 설정</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">테마 및 레이아웃 커스텀</p>
          </div>
        </div>
      </div>

      <div className="p-3 space-y-3 flex-1">
        {/* 1. 테마 & 해상도 */}
        <SectionCard title="테마 & 해상도" icon={Layers}>
          {/* 테마 모드 */}
          <div>
            <label className="text-[11px] font-medium text-zinc-400 block mb-1.5">
              테마 프리셋
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleApplyTheme('dark')}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-xs transition-all cursor-pointer ${
                  styleSettings.themeMode === 'dark'
                    ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                    : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#5ea881]" />
                <span>눈 편한 다크</span>
              </button>
              <button
                type="button"
                onClick={() => handleApplyTheme('light')}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-xs transition-all cursor-pointer ${
                  styleSettings.themeMode === 'light'
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-medium shadow-xs'
                    : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>저눈부심 라이트</span>
              </button>
            </div>
          </div>

          {/* 해상도 규격 */}
          <div>
            <label className="text-[11px] font-medium text-zinc-400 block mb-1.5">
              캔버스 해상도
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {RESOLUTIONS.map((res) => {
                const isSelected =
                  styleSettings.resolutionWidth === res.width &&
                  styleSettings.resolutionHeight === res.height;
                const shortLabel = res.label.split('(')[1]?.replace(')', '') || res.aspect;
                return (
                  <button
                    key={`${res.width}x${res.height}`}
                    type="button"
                    onClick={() =>
                      update({
                        resolutionWidth: res.width,
                        resolutionHeight: res.height,
                      })
                    }
                    className={`py-1.5 px-2 rounded-lg border text-left flex flex-col transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                        : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium">
                        {res.width}×{res.height}
                      </span>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#5ea881]" />}
                    </div>
                    <span className="text-[10px] text-zinc-500 truncate mt-0.5">
                      {shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionCard>

        {/* 2. 배경 스타일 */}
        <SectionCard title="배경 색상 & 스타일" icon={Palette}>
          {/* 단색 vs 그라데이션 토글 */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-zinc-400">배경 모드</span>
            <div className="flex rounded-lg bg-white/[0.03] p-0.5 border border-white/[0.06] text-[10px]">
              <button
                type="button"
                onClick={() => update({ bgType: 'solid' })}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  styleSettings.bgType === 'solid'
                    ? 'bg-[#5ea881]/20 text-[#71cf9d] font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                단색
              </button>
              <button
                type="button"
                onClick={() => update({ bgType: 'gradient' })}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  styleSettings.bgType === 'gradient'
                    ? 'bg-[#5ea881]/20 text-[#71cf9d] font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                그라데이션
              </button>
            </div>
          </div>

          {/* Solid Mode */}
          {styleSettings.bgType !== 'gradient' ? (
            <div className="space-y-3">
              {/* Custom Color Input */}
              <div className="flex items-center gap-2">
                <label className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 cursor-pointer flex-shrink-0 shadow-xs">
                  <input
                    type="color"
                    value={isValidHex(styleSettings.bgColor) ? styleSettings.bgColor : '#1b2621'}
                    onChange={(e) => {
                      const val = e.target.value;
                      const isDark = isDarkColor(val);
                      update({
                        bgColor: val,
                        bgType: 'solid',
                        themeMode: isDark ? 'dark' : 'light',
                      });
                    }}
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                  />
                  <span
                    className="block w-full h-full"
                    style={{ backgroundColor: styleSettings.bgColor || '#1b2621' }}
                  />
                </label>
                <input
                  type="text"
                  value={styleSettings.bgColor || '#1b2621'}
                  onChange={(e) => {
                    const val = e.target.value;
                    update({ bgColor: val, bgType: 'solid' });
                    if (isValidHex(val)) {
                      update({
                        bgColor: val,
                        bgType: 'solid',
                        themeMode: isDarkColor(val) ? 'dark' : 'light',
                      });
                    }
                  }}
                  placeholder="#1b2621"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 font-mono text-xs focus:outline-none focus:border-[#5ea881]/60"
                />
              </div>

              {/* Eye-Comfort Recommendations 6x2 Swatch Grid */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#5ea881]" />
                    <span>눈 건강 추천 12색</span>
                  </span>
                  {selectedBgColorObj && (
                    <span className="text-[10px] text-[#71cf9d] font-mono truncate max-w-[120px]">
                      {selectedBgColorObj.name}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {EYE_COMFORT_BG_COLORS.map((color) => {
                    const isSelected =
                      styleSettings.bgType === 'solid' &&
                      styleSettings.bgColor?.toLowerCase() === color.hex.toLowerCase();
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => {
                          update({
                            bgColor: color.hex,
                            bgType: 'solid',
                            themeMode: color.type,
                          });
                        }}
                        className={`w-full aspect-square rounded-lg transition-transform hover:scale-110 flex items-center justify-center relative cursor-pointer shadow-xs ${
                          isSelected
                            ? 'ring-2 ring-[#5ea881] ring-offset-2 ring-offset-[#111215] scale-105'
                            : 'border border-white/10 hover:border-white/25'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={`${color.name} (${color.hex}) - ${color.desc}`}
                      >
                        {isSelected && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              color.type === 'dark' ? 'text-white' : 'text-zinc-950'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
                {selectedBgColorObj && (
                  <p className="text-[10px] text-zinc-500 mt-1 leading-tight">
                    {selectedBgColorObj.desc}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* Gradient Mode */
            <div className="space-y-1.5">
              <label className="text-[10px] text-zinc-400 block">추천 그라데이션</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-0.5 custom-scrollbar">
                {GRADIENT_PRESETS.map((preset) => {
                  const isSelected = styleSettings.gradientPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        update({
                          gradientPreset: preset.id,
                          bgType: 'gradient',
                          themeMode: preset.isDark ? 'dark' : 'light',
                        })
                      }
                      className={`p-1.5 rounded-lg border text-left transition-all flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'border-[#5ea881]/50 bg-[#5ea881]/15 text-[#71cf9d] font-medium shadow-xs'
                          : 'border-white/[0.06] bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-md flex-shrink-0 border border-white/20 shadow-xs"
                        style={{ background: preset.css }}
                      />
                      <span className="truncate text-[10px]">{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </SectionCard>

        {/* 3. 카드 스타일 & 효과 */}
        <SectionCard title="카드 & 효과" icon={CreditCard}>
          {/* Card Color Input */}
          <div className="space-y-2">
            <span className="text-[11px] font-medium text-zinc-400 block">
              카드 배경 색상
            </span>
            <div className="flex items-center gap-2">
              <label className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 cursor-pointer flex-shrink-0 shadow-xs">
                <input
                  type="color"
                  value={
                    isValidHex(styleSettings.cardBgColor)
                      ? styleSettings.cardBgColor
                      : '#16211c'
                  }
                  onChange={(e) => update({ cardBgColor: e.target.value })}
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                />
                <span
                  className="block w-full h-full"
                  style={{ backgroundColor: styleSettings.cardBgColor || '#16211c' }}
                />
              </label>
              <input
                type="text"
                value={styleSettings.cardBgColor || '#16211c'}
                onChange={(e) => update({ cardBgColor: e.target.value })}
                placeholder="#16211c"
                className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 font-mono text-xs focus:outline-none focus:border-[#5ea881]/60"
              />
            </div>

            {/* 6x2 Card Colors Grid */}
            <div className="pt-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#5ea881]" />
                  <span>눈 건강 카드 12색</span>
                </span>
                {selectedCardColorObj && (
                  <span className="text-[10px] text-[#71cf9d] font-mono truncate max-w-[120px]">
                    {selectedCardColorObj.name}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {EYE_COMFORT_CARD_COLORS.map((color) => {
                  const isSelected =
                    styleSettings.cardBgColor?.toLowerCase() === color.hex.toLowerCase();
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => update({ cardBgColor: color.hex })}
                      className={`w-full aspect-square rounded-lg transition-transform hover:scale-110 flex items-center justify-center relative cursor-pointer shadow-xs ${
                        isSelected
                          ? 'ring-2 ring-[#5ea881] ring-offset-2 ring-offset-[#111215] scale-105'
                          : 'border border-white/10 hover:border-white/25'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (${color.hex}) - ${color.desc}`}
                    >
                      {isSelected && (
                        <Check
                          className={`w-3.5 h-3.5 ${
                            color.type === 'dark' ? 'text-white' : 'text-zinc-950'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card Opacity Slider */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">카드 불투명도</span>
              <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                {styleSettings.cardOpacity ?? styleSettings.glassOpacity ?? 75}%
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={styleSettings.cardOpacity ?? styleSettings.glassOpacity ?? 75}
              onChange={(e) => {
                const val = Number(e.target.value);
                update({ cardOpacity: val, glassOpacity: val });
              }}
              className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-4 gap-1 text-[10px]">
              {[40, 60, 80, 100].map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => update({ cardOpacity: op, glassOpacity: op })}
                  className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                    (styleSettings.cardOpacity ?? styleSettings.glassOpacity ?? 75) === op
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {op}%
                </button>
              ))}
            </div>
          </div>

          {/* Glass Blur Slider */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">배경 블러 (Blur)</span>
              <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                {styleSettings.glassBlur ?? 16}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={styleSettings.glassBlur ?? 16}
              onChange={(e) => update({ glassBlur: Number(e.target.value) })}
              className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
            />
          </div>

          {/* Typography */}
          <div className="pt-2 border-t border-white/[0.04]">
            <span className="text-zinc-400 block mb-1.5 text-[11px]">서체 선택</span>
            <div className="grid grid-cols-4 gap-1">
              {[
                { label: '고딕', val: 'gothic' },
                { label: '명조', val: 'serif' },
                { label: '모노', val: 'mono' },
                { label: '인터', val: 'rounded' },
              ].map((f) => (
                <button
                  key={f.val}
                  type="button"
                  onClick={() => update({ fontFamily: f.val })}
                  className={`py-1 rounded-md border text-center text-[10px] transition-colors cursor-pointer ${
                    styleSettings.fontFamily === f.val
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius */}
          <div className="pt-1">
            <span className="text-zinc-400 block mb-1.5 text-[11px]">모서리 둥글기</span>
            <div className="grid grid-cols-4 gap-1">
              {[
                { label: '직각', val: 'none' },
                { label: '작게', val: 'md' },
                { label: '기본', val: 'xl' },
                { label: '크게', val: '3xl' },
              ].map((r) => (
                <button
                  key={r.val}
                  type="button"
                  onClick={() => update({ borderRadius: r.val })}
                  className={`py-1 rounded-md border text-center text-[10px] transition-colors cursor-pointer ${
                    (styleSettings.borderRadius || 'xl') === r.val
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* 4. 헤더 텍스트 */}
        <SectionCard title="헤더 텍스트" icon={Type}>
          {/* 메인 타이틀 */}
          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-zinc-200">
                메인 타이틀
              </span>
              <button
                type="button"
                onClick={() => update({ showTitle: !isTitleOn })}
                className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                  isTitleOn
                    ? 'bg-[#5ea881]/20 text-[#71cf9d] border border-[#5ea881]/40'
                    : 'bg-white/[0.04] text-zinc-500 border border-white/[0.06]'
                }`}
              >
                {isTitleOn ? 'ON' : 'OFF'}
              </button>
            </div>
            {isTitleOn && (
              <input
                type="text"
                value={styleSettings.wallpaperTitle ?? 'WEEKLY FOCUS'}
                onChange={(e) => update({ wallpaperTitle: e.target.value })}
                placeholder="타이틀 입력..."
                className="w-full px-2.5 py-1.5 bg-white/[0.03] border border-white/[0.08] rounded-md text-zinc-200 text-xs focus:outline-none focus:border-[#5ea881]/60"
              />
            )}
          </div>

          {/* 서브타이틀 / 문구 */}
          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-zinc-200">
                서브타이틀 / 문구
              </span>
              <button
                type="button"
                onClick={() =>
                  update({
                    showSubtitle: !isSubtitleOn,
                    showQuote: !isSubtitleOn,
                  })
                }
                className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                  isSubtitleOn
                    ? 'bg-[#5ea881]/20 text-[#71cf9d] border border-[#5ea881]/40'
                    : 'bg-white/[0.04] text-zinc-500 border border-white/[0.06]'
                }`}
              >
                {isSubtitleOn ? 'ON' : 'OFF'}
              </button>
            </div>
            {isSubtitleOn && (
              <input
                type="text"
                value={
                  styleSettings.wallpaperSubtitle ??
                  styleSettings.quoteText ??
                  'Stay focused, stay consistent'
                }
                onChange={(e) =>
                  update({
                    wallpaperSubtitle: e.target.value,
                    quoteText: e.target.value,
                  })
                }
                placeholder="서브 문구 입력..."
                className="w-full px-2.5 py-1.5 bg-white/[0.03] border border-white/[0.08] rounded-md text-zinc-200 text-xs focus:outline-none focus:border-[#5ea881]/60"
              />
            )}
          </div>
        </SectionCard>

        {/* 5. 위젯 크기 및 배치 */}
        <SectionCard title="위젯 크기 및 위치" icon={LayoutGrid}>
          {/* 배치 프리셋 */}
          <div>
            <label className="text-[10px] text-zinc-400 block mb-1.5">
              배치 프리셋
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {WIDGET_LAYOUT_PRESETS.map((preset) => {
                const isSelected =
                  styleSettings.widgetWidth === preset.width &&
                  styleSettings.widgetHeight === preset.height &&
                  styleSettings.widgetPosX === preset.posX &&
                  styleSettings.widgetPosY === preset.posY;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      update({
                        widgetWidth: preset.width,
                        widgetHeight: preset.height,
                        widgetPosX: preset.posX,
                        widgetPosY: preset.posY,
                        layoutPreset: preset.id,
                      })
                    }
                    className={`p-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                        : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="text-[11px] font-medium leading-tight">
                      {preset.label}
                    </div>
                    <div className="text-[9px] text-zinc-500 mt-0.5 truncate">
                      {preset.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 너비 조절 */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-zinc-500" />
                <span>너비 (Width)</span>
              </span>
              <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                {styleSettings.widgetWidth ?? 92}%
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={styleSettings.widgetWidth ?? 92}
              onChange={(e) =>
                update({ widgetWidth: Number(e.target.value), layoutPreset: 'custom' })
              }
              className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-4 gap-1 text-[10px]">
              {[66, 76, 92, 100].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => update({ widgetWidth: w, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                    (styleSettings.widgetWidth ?? 92) === w
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {w}%
                </button>
              ))}
            </div>
          </div>

          {/* 높이 조절 */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-zinc-500 rotate-90" />
                <span>높이 (Height)</span>
              </span>
              <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                {styleSettings.widgetHeight ?? 84}%
              </span>
            </div>
            <input
              type="range"
              min="45"
              max="96"
              value={styleSettings.widgetHeight ?? 84}
              onChange={(e) =>
                update({ widgetHeight: Number(e.target.value), layoutPreset: 'custom' })
              }
              className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-4 gap-1 text-[10px]">
              {[68, 74, 84, 94].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => update({ widgetHeight: h, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                    (styleSettings.widgetHeight ?? 84) === h
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {h}%
                </button>
              ))}
            </div>
          </div>

          {/* 위치 X */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <Move className="w-3 h-3 text-zinc-500" />
                <span>가로 위치 (X)</span>
              </span>
              <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                {styleSettings.widgetPosX ?? 50}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={styleSettings.widgetPosX ?? 50}
              onChange={(e) =>
                update({ widgetPosX: Number(e.target.value), layoutPreset: 'custom' })
              }
              className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {[
                { label: '좌측', val: 0 },
                { label: '중앙', val: 50 },
                { label: '우측', val: 100 },
              ].map((pos) => (
                <button
                  key={pos.val}
                  type="button"
                  onClick={() => update({ widgetPosX: pos.val, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                    (styleSettings.widgetPosX ?? 50) === pos.val
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          {/* 위치 Y */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <Move className="w-3 h-3 text-zinc-500 rotate-90" />
                <span>세로 위치 (Y)</span>
              </span>
              <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                {styleSettings.widgetPosY ?? 50}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={styleSettings.widgetPosY ?? 50}
              onChange={(e) =>
                update({ widgetPosY: Number(e.target.value), layoutPreset: 'custom' })
              }
              className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {[
                { label: '상단', val: 0 },
                { label: '중앙', val: 50 },
                { label: '하단', val: 100 },
              ].map((pos) => (
                <button
                  key={pos.val}
                  type="button"
                  onClick={() => update({ widgetPosY: pos.val, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                    (styleSettings.widgetPosY ?? 50) === pos.val
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* 6. 모드별 세부 옵션 */}
        {mode === 'weekly' ? (
          <SectionCard title="스케줄 위젯 옵션" icon={Layers}>
            {/* 레이아웃 형태 */}
            <div>
              <span className="text-zinc-400 block mb-1.5 text-[11px]">
                위젯 레이아웃 형태
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => update({ scheduleViewType: 'timeline' })}
                  className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                    (styleSettings.scheduleViewType || 'timeline') === 'timeline'
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="text-[11px] font-medium">시간표 타임라인</div>
                  <div className="text-[9px] text-zinc-500 mt-0.5">정규 시간대 정렬</div>
                </button>
                <button
                  type="button"
                  onClick={() => update({ scheduleViewType: 'card' })}
                  className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                    styleSettings.scheduleViewType === 'card'
                      ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                      : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="text-[11px] font-medium">시간순 카드 목록</div>
                  <div className="text-[9px] text-zinc-500 mt-0.5">컴팩트 순차 정렬</div>
                </button>
              </div>
            </div>

            {/* 일정 블록 불투명도 */}
            <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-400">일정 블록 불투명도</span>
                <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
                  {styleSettings.scheduleEventOpacity ?? 100}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={styleSettings.scheduleEventOpacity ?? 100}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  update({ scheduleEventOpacity: val });
                }}
                className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
              />
              <div className="grid grid-cols-4 gap-1 text-[10px]">
                {[40, 60, 80, 100].map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => update({ scheduleEventOpacity: op })}
                    className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                      (styleSettings.scheduleEventOpacity ?? 100) === op
                        ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                        : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {op}%
                  </button>
                ))}
              </div>
              <p className="text-[9.5px] text-zinc-500 leading-tight pt-0.5">
                100%는 배경 격자를 완전히 가리며, 낮추면 반투명해집니다.
              </p>
            </div>
          </SectionCard>
        ) : (
          <SectionCard title="할 일 위젯 옵션" icon={Layers}>
            {/* 열 배치 */}
            <div>
              <span className="text-zinc-400 block mb-1.5 text-[11px]">열 배치</span>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { label: '2열', val: 2 },
                  { label: '3열', val: 3 },
                  { label: '4열', val: 4 },
                ].map((col) => (
                  <button
                    key={col.val}
                    type="button"
                    onClick={() => update({ todoColumns: col.val })}
                    className={`py-1 rounded-md border text-center text-[11px] transition-colors cursor-pointer ${
                      styleSettings.todoColumns === col.val
                        ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                        : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 완료 항목 스타일 */}
            <div className="pt-2 border-t border-white/[0.04]">
              <span className="text-zinc-400 block mb-1.5 text-[11px]">완료 항목 표시</span>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { label: '취소선', val: 'strike' },
                  { label: '흐리게', val: 'dim' },
                  { label: '숨김', val: 'hide' },
                ].map((st) => (
                  <button
                    key={st.val}
                    type="button"
                    onClick={() => update({ completedStyle: st.val })}
                    className={`py-1 rounded-md border text-center text-[11px] transition-colors cursor-pointer ${
                      styleSettings.completedStyle === st.val
                        ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                        : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </SectionCard>
        )}
      </div>
    </div>
  );
};
