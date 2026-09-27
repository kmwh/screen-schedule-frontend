import React from 'react';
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
} from 'lucide-react';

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

  return (
    <div className="w-80 h-full bg-[#141519] border-r border-[#282a35] flex flex-col overflow-y-auto select-none text-xs">
      <div className="p-3.5 border-b border-[#282a35] flex items-center justify-between">
        <h3 className="font-semibold text-[#dadde6] flex items-center gap-1.5 text-xs">
          <Sliders className="w-3.5 h-3.5 text-[#5ea881]" />
          <span>스타일 & 컬러 설정</span>
        </h3>
        <span className="text-[10px] text-[#7d8191] font-mono">v1.2</span>
      </div>

      <div className="p-3.5 space-y-5 flex-1 text-[#8e92a2]">
        {/* 1. Theme Presets */}
        <div>
          <label className="text-[11px] font-medium text-[#8e92a2] block mb-1.5">
            테마 모드
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => handleApplyTheme('dark')}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md border text-xs transition-colors ${
                styleSettings.themeMode === 'dark'
                  ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                  : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
              }`}
            >
              <Moon className="w-3 h-3 text-[#5ea881]" />
              <span>눈 편한 다크</span>
            </button>
            <button
              onClick={() => handleApplyTheme('light')}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md border text-xs transition-colors ${
                styleSettings.themeMode === 'light'
                  ? 'bg-[#282a35] border-[#d69b4c] text-[#edf0f7] font-medium'
                  : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
              }`}
            >
              <Sun className="w-3 h-3 text-[#d69b4c]" />
              <span>저눈부심 라이트</span>
            </button>
          </div>
        </div>

        {/* 2. Canvas Resolution */}
        <div>
          <label className="text-[11px] font-medium text-[#8e92a2] block mb-1.5">
            해상도 규격
          </label>
          <div className="space-y-1">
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
                  className={`w-full py-1.5 px-2.5 rounded-md border text-left flex items-center justify-between text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#282a35] border-[#424556] text-[#edf0f7] font-medium'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                  }`}
                >
                  <span className="font-mono text-[11px]">{res.label}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#5ea881]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Background Color & Style */}
        <div className="space-y-3 pt-3 border-t border-[#282a35]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#dadde6] flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#5ea881]" />
              <span>배경 색상 (임의 설정 / 눈 건강 추천)</span>
            </span>
            <div className="flex rounded bg-[#1b1c22] p-0.5 border border-[#292b36] text-[10px]">
              <button
                onClick={() => update({ bgType: 'solid' })}
                className={`px-2 py-0.5 rounded transition-colors ${
                  styleSettings.bgType === 'solid'
                    ? 'bg-[#282a35] text-[#edf0f7] font-medium'
                    : 'text-[#6e7281] hover:text-[#dadde6]'
                }`}
              >
                단색
              </button>
              <button
                onClick={() => update({ bgType: 'gradient' })}
                className={`px-2 py-0.5 rounded transition-colors ${
                  styleSettings.bgType === 'gradient'
                    ? 'bg-[#282a35] text-[#edf0f7] font-medium'
                    : 'text-[#6e7281] hover:text-[#dadde6]'
                }`}
              >
                그라데이션
              </button>
            </div>
          </div>

          {/* Arbitrary Custom Color Picker for Background */}
          <div>
            <span className="text-[10px] text-[#6e7281] block mb-1">
              사용자 임의 색상 선택
            </span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={
                  isValidHex(styleSettings.bgColor)
                    ? styleSettings.bgColor
                    : '#1b2621'
                }
                onChange={(e) => {
                  const val = e.target.value;
                  const isDark = isDarkColor(val);
                  update({
                    bgColor: val,
                    bgType: 'solid',
                    themeMode: isDark ? 'dark' : 'light',
                  });
                }}
                className="w-8 h-8 rounded cursor-pointer border border-[#383b4a] bg-transparent p-0 flex-shrink-0"
                title="클릭하여 원하는 색상 자유 선택"
              />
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
                className="flex-1 px-2.5 py-1.5 rounded bg-[#1b1c22] border border-[#292b36] text-[#dadde6] font-mono text-[11px] focus:outline-none focus:border-[#5ea881]"
              />
            </div>
          </div>

          {/* Recommended Eye-Comfort Background Colors */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-[#6e7281] flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#5ea881]" />
                <span>눈 건강 추천 배경 색상</span>
              </span>
              <span className="text-[9px] text-[#5ea881]">저자극 12종</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
              {EYE_COMFORT_BG_COLORS.map((color) => {
                const isSelected =
                  styleSettings.bgType === 'solid' &&
                  styleSettings.bgColor?.toLowerCase() === color.hex.toLowerCase();
                return (
                  <button
                    key={color.id}
                    onClick={() => {
                      update({
                        bgColor: color.hex,
                        bgType: 'solid',
                        themeMode: color.type,
                      });
                    }}
                    className={`rounded-md p-1.5 text-left border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'border-[#5ea881] bg-[#282a35] text-[#edf0f7] font-medium shadow-xs'
                        : 'border-[#292b36] hover:border-[#3d4253] bg-[#1b1c22] text-[#8e92a2]'
                    }`}
                    title={color.desc}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full flex-shrink-0 border border-white/20 shadow-xs"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="truncate flex-1">
                      <div className="truncate text-[10px] leading-tight">
                        {color.name}
                      </div>
                      <div className="text-[9px] font-mono text-[#6e7281]">
                        {color.hex}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gradient Presets (Optional view when gradient mode is chosen) */}
          {styleSettings.bgType === 'gradient' && (
            <div className="pt-2 border-t border-[#282a35]/60">
              <label className="text-[10px] text-[#6e7281] block mb-1">
                추천 그라데이션 프리셋
              </label>
              <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-0.5">
                {GRADIENT_PRESETS.map((preset) => {
                  const isSelected = styleSettings.gradientPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() =>
                        update({
                          gradientPreset: preset.id,
                          bgType: 'gradient',
                          themeMode: preset.isDark ? 'dark' : 'light',
                        })
                      }
                      className={`rounded-md p-1.5 text-left border transition-colors flex items-center gap-1.5 ${
                        isSelected
                          ? 'border-[#5ea881] bg-[#282a35] text-[#edf0f7] font-medium'
                          : 'border-[#292b36] hover:border-[#3a3d4c] bg-[#1b1c22] text-[#8e92a2]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded flex-shrink-0 border border-white/10"
                        style={{ background: preset.css }}
                      />
                      <span className="truncate text-[10px]">{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 4. Card Color & Glass Controls */}
        <div className="space-y-3 pt-3 border-t border-[#282a35]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#dadde6] flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#5ea881]" />
              <span>카드 색상 (임의 설정 / 눈 건강 추천)</span>
            </span>
          </div>

          {/* Arbitrary Custom Color Picker for Card */}
          <div>
            <span className="text-[10px] text-[#6e7281] block mb-1">
              카드 임의 배경색 선택
            </span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={
                  isValidHex(styleSettings.cardBgColor)
                    ? styleSettings.cardBgColor
                    : '#16211c'
                }
                onChange={(e) => update({ cardBgColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border border-[#383b4a] bg-transparent p-0 flex-shrink-0"
                title="원하는 카드 배경색 직접 선택"
              />
              <input
                type="text"
                value={styleSettings.cardBgColor || '#16211c'}
                onChange={(e) => update({ cardBgColor: e.target.value })}
                placeholder="#16211c"
                className="flex-1 px-2.5 py-1.5 rounded bg-[#1b1c22] border border-[#292b36] text-[#dadde6] font-mono text-[11px] focus:outline-none focus:border-[#5ea881]"
              />
            </div>
          </div>

          {/* Recommended Eye-Comfort Card Colors */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-[#6e7281] flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#5ea881]" />
                <span>눈 건강 추천 카드 색상</span>
              </span>
              <span className="text-[9px] text-[#5ea881]">저자극 12종</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
              {EYE_COMFORT_CARD_COLORS.map((color) => {
                const isSelected =
                  styleSettings.cardBgColor?.toLowerCase() === color.hex.toLowerCase();
                return (
                  <button
                    key={color.id}
                    onClick={() => update({ cardBgColor: color.hex })}
                    className={`rounded-md p-1.5 text-left border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'border-[#5ea881] bg-[#282a35] text-[#edf0f7] font-medium shadow-xs'
                        : 'border-[#292b36] hover:border-[#3d4253] bg-[#1b1c22] text-[#8e92a2]'
                    }`}
                    title={color.desc}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full flex-shrink-0 border border-white/20 shadow-xs"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="truncate flex-1">
                      <div className="truncate text-[10px] leading-tight">
                        {color.name}
                      </div>
                      <div className="text-[9px] font-mono text-[#6e7281]">
                        {color.hex}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Opacity & Blur Sliders */}
          <div className="space-y-2 pt-2 border-t border-[#282a35]/60">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#6e7281]">카드 불투명도</span>
              <span className="font-mono text-[#dadde6] text-[10px]">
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
              className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-4 gap-1 text-[10px]">
              {[40, 60, 80, 100].map((op) => (
                <button
                  key={op}
                  onClick={() => update({ cardOpacity: op, glassOpacity: op })}
                  className={`py-0.5 rounded border text-center transition-colors ${
                    (styleSettings.cardOpacity ?? styleSettings.glassOpacity ?? 75) === op
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                  }`}
                >
                  {op}%
                </button>
              ))}
            </div>

            {mode === 'weekly' && (
              <div className="pt-2 mt-2 border-t border-[#282a35]/50 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#6e7281]">일정 블록 불투명도</span>
                  <span className="font-mono text-[#dadde6] text-[10px]">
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
                  className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
                />
                <div className="grid grid-cols-4 gap-1 text-[10px]">
                  {[40, 60, 80, 100].map((op) => (
                    <button
                      key={op}
                      type="button"
                      onClick={() => update({ scheduleEventOpacity: op })}
                      className={`py-0.5 rounded border text-center transition-colors ${
                        (styleSettings.scheduleEventOpacity ?? 100) === op
                          ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                          : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                      }`}
                    >
                      {op}%
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#6e7281]">배경 블러 (Blur)</span>
              <span className="font-mono text-[#dadde6] text-[10px]">
                {styleSettings.glassBlur ?? 16}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={styleSettings.glassBlur ?? 16}
              onChange={(e) => update({ glassBlur: Number(e.target.value) })}
              className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
            />
          </div>

          {/* Typography */}
          <div className="pt-1">
            <span className="text-[#6e7281] block mb-1 text-[10px]">서체</span>
            <div className="grid grid-cols-2 gap-1">
              {[
                { label: '고딕 (Pretendard)', val: 'gothic' },
                { label: '명조 (Serif)', val: 'serif' },
                { label: '모노 (Code)', val: 'mono' },
                { label: '인터 (Inter)', val: 'rounded' },
              ].map((f) => (
                <button
                  key={f.val}
                  onClick={() => update({ fontFamily: f.val })}
                  className={`py-1 px-1.5 rounded border text-center text-[10px] transition-colors ${
                    styleSettings.fontFamily === f.val
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius */}
          <div>
            <span className="text-[#6e7281] block mb-1 text-[10px]">모서리 둥글기</span>
            <div className="grid grid-cols-4 gap-1">
              {[
                { label: '직각', val: 'none' },
                { label: '작게', val: 'md' },
                { label: '기본', val: 'xl' },
                { label: '크게', val: '3xl' },
              ].map((r) => (
                <button
                  key={r.val}
                  onClick={() => update({ borderRadius: r.val })}
                  className={`py-1 rounded border text-center text-[10px] transition-colors ${
                    (styleSettings.borderRadius || 'xl') === r.val
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5. Header Texts (Individually Toggleable On/Off) */}
        <div className="space-y-3 pt-3 border-t border-[#282a35]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#dadde6] flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-[#5ea881]" />
              <span>헤더 텍스트 (개별 On/Off)</span>
            </span>
          </div>

          {/* 5-1. Main Title Toggle & Input */}
          <div className="p-2.5 rounded-md bg-[#1b1c22] border border-[#292b36] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#dadde6]">
                메인 타이틀
              </span>
              <button
                type="button"
                onClick={() => update({ showTitle: !isTitleOn })}
                className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
                  isTitleOn
                    ? 'bg-[#5ea881]/20 text-[#5ea881] border border-[#5ea881]/40'
                    : 'bg-[#242631] text-[#6e7281] border border-[#333646]'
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
                className="w-full px-2 py-1 bg-[#141519] border border-[#292b36] rounded text-[#dadde6] text-xs focus:outline-none focus:border-[#5ea881]"
              />
            )}
          </div>

          {/* 5-2. Subtitle / Quote Toggle & Input */}
          <div className="p-2.5 rounded-md bg-[#1b1c22] border border-[#292b36] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#dadde6]">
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
                className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
                  isSubtitleOn
                    ? 'bg-[#5ea881]/20 text-[#5ea881] border border-[#5ea881]/40'
                    : 'bg-[#242631] text-[#6e7281] border border-[#333646]'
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
                className="w-full px-2 py-1 bg-[#141519] border border-[#292b36] rounded text-[#dadde6] text-xs focus:outline-none focus:border-[#5ea881]"
              />
            )}
          </div>
        </div>

        {/* 6. Widget Size & Custom Placement */}
        <div className="space-y-3.5 pt-3 border-t border-[#282a35]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#dadde6] flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5 text-[#5ea881]" />
              <span>위젯 크기 및 배치</span>
            </span>
          </div>

          {/* Quick Layout Presets */}
          <div>
            <label className="text-[10px] text-[#6e7281] block mb-1">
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
                    onClick={() =>
                      update({
                        widgetWidth: preset.width,
                        widgetHeight: preset.height,
                        widgetPosX: preset.posX,
                        widgetPosY: preset.posY,
                        layoutPreset: preset.id,
                      })
                    }
                    className={`p-1.5 rounded-md border text-left transition-all ${
                      isSelected
                        ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium shadow-xs'
                        : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6] hover:border-[#3a3e4e]'
                    }`}
                  >
                    <div className="text-[11px] font-medium leading-tight">
                      {preset.label}
                    </div>
                    <div className="text-[9px] text-[#6e7281] mt-0.5 truncate">
                      {preset.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Adjustments */}
          <div className="space-y-2 pt-1 border-t border-[#282a35]/60">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#8e92a2] flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-[#6e7281]" />
                <span>너비 (Width)</span>
              </span>
              <span className="font-mono text-[#dadde6] text-[10px]">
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
              className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-4 gap-1 text-[10px]">
              {[66, 76, 92, 100].map((w) => (
                <button
                  key={w}
                  onClick={() => update({ widgetWidth: w, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded border text-center transition-colors ${
                    (styleSettings.widgetWidth ?? 92) === w
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                  }`}
                >
                  {w}%
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#8e92a2] flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-[#6e7281] rotate-90" />
                <span>높이 (Height)</span>
              </span>
              <span className="font-mono text-[#dadde6] text-[10px]">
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
              className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-4 gap-1 text-[10px]">
              {[68, 74, 84, 94].map((h) => (
                <button
                  key={h}
                  onClick={() => update({ widgetHeight: h, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded border text-center transition-colors ${
                    (styleSettings.widgetHeight ?? 84) === h
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                  }`}
                >
                  {h}%
                </button>
              ))}
            </div>
          </div>

          {/* Position Adjustments */}
          <div className="space-y-2 pt-1 border-t border-[#282a35]/60">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#8e92a2] flex items-center gap-1">
                <Move className="w-3 h-3 text-[#6e7281]" />
                <span>가로 위치 (X)</span>
              </span>
              <span className="font-mono text-[#dadde6] text-[10px]">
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
              className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {[
                { label: '좌측', val: 0 },
                { label: '중앙', val: 50 },
                { label: '우측', val: 100 },
              ].map((pos) => (
                <button
                  key={pos.val}
                  onClick={() => update({ widgetPosX: pos.val, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded border text-center transition-colors ${
                    (styleSettings.widgetPosX ?? 50) === pos.val
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#8e92a2] flex items-center gap-1">
                <Move className="w-3 h-3 text-[#6e7281] rotate-90" />
                <span>세로 위치 (Y)</span>
              </span>
              <span className="font-mono text-[#dadde6] text-[10px]">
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
              className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
            />
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {[
                { label: '상단', val: 0 },
                { label: '중앙', val: 50 },
                { label: '하단', val: 100 },
              ].map((pos) => (
                <button
                  key={pos.val}
                  onClick={() => update({ widgetPosY: pos.val, layoutPreset: 'custom' })}
                  className={`py-0.5 rounded border text-center transition-colors ${
                    (styleSettings.widgetPosY ?? 50) === pos.val
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 7. Mode-specific Options for Weekly Schedule */}
        {mode === 'weekly' && (
          <div className="space-y-3 pt-3 border-t border-[#282a35]">
            <span className="text-[11px] font-medium text-[#8e92a2] block">
              1주 스케줄 위젯 옵션
            </span>
            <div>
              <span className="text-[#6e7281] block mb-1 text-[11px]">
                위젯 레이아웃 형태
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => update({ scheduleViewType: 'timeline' })}
                  className={`p-1.5 rounded-md border text-center transition-all ${
                    (styleSettings.scheduleViewType || 'timeline') === 'timeline'
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                  }`}
                >
                  <div className="text-[11px] font-medium">시간표 타임라인</div>
                  <div className="text-[9px] text-[#6e7281] mt-0.5">시간대/순서 완벽 정렬</div>
                </button>
                <button
                  type="button"
                  onClick={() => update({ scheduleViewType: 'card' })}
                  className={`p-1.5 rounded-md border text-center transition-all ${
                    styleSettings.scheduleViewType === 'card'
                      ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                      : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                  }`}
                >
                  <div className="text-[11px] font-medium">시간순 카드 목록</div>
                  <div className="text-[9px] text-[#6e7281] mt-0.5">컴팩트 시간순 정렬</div>
                </button>
              </div>
            </div>

            {/* 일정 블록 불투명도 조절 */}
            <div className="space-y-1.5 pt-2 border-t border-[#282a35]/60">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#6e7281]">일정 블록 불투명도</span>
                <span className="font-mono text-[#dadde6] text-[10px]">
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
                className="w-full accent-[#5ea881] bg-[#282a35] rounded-lg cursor-pointer h-1"
              />
              <div className="grid grid-cols-4 gap-1 text-[10px]">
                {[40, 60, 80, 100].map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => update({ scheduleEventOpacity: op })}
                    className={`py-0.5 rounded border text-center transition-colors ${
                      (styleSettings.scheduleEventOpacity ?? 100) === op
                        ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7]'
                        : 'bg-[#1b1c22] border-[#292b36] text-[#6e7281] hover:text-[#dadde6]'
                    }`}
                  >
                    {op}%
                  </button>
                ))}
              </div>
              <p className="text-[9.5px] text-[#6e7281] leading-tight pt-0.5">
                100%는 뒤의 격자를 완전히 가리며, 낮추면 반투명해집니다.
              </p>
            </div>
          </div>
        )}

        {/* 8. Mode-specific Options for Todo */}
        {mode === 'todo' && (
          <div className="space-y-3 pt-3 border-t border-[#282a35]">
            <span className="text-[11px] font-medium text-[#8e92a2] block">
              할 일 옵션
            </span>

            <div>
              <span className="text-[#6e7281] block mb-1 text-[11px]">열 배치</span>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { label: '2열', val: 2 },
                  { label: '3열', val: 3 },
                  { label: '4열', val: 4 },
                ].map((col) => (
                  <button
                    key={col.val}
                    onClick={() => update({ todoColumns: col.val })}
                    className={`py-1 rounded border text-center text-[11px] transition-colors ${
                      styleSettings.todoColumns === col.val
                        ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                        : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                    }`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[#6e7281] block mb-1 text-[11px]">완료 항목</span>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { label: '취소선', val: 'strike' },
                  { label: '흐리게', val: 'dim' },
                  { label: '숨김', val: 'hide' },
                ].map((st) => (
                  <button
                    key={st.val}
                    onClick={() => update({ completedStyle: st.val })}
                    className={`py-1 rounded border text-center text-[11px] transition-colors ${
                      styleSettings.completedStyle === st.val
                        ? 'bg-[#282a35] border-[#5ea881] text-[#edf0f7] font-medium'
                        : 'bg-[#1b1c22] border-[#292b36] text-[#8e92a2] hover:text-[#dadde6]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
