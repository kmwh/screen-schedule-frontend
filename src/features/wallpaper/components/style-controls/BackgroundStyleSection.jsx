import React from 'react';
import { Palette, Sparkles, Check } from 'lucide-react';
import { isDarkColor, isValidHex } from '@/shared/utils/colorUtils';
import { EYE_COMFORT_BG_COLORS, GRADIENT_PRESETS } from '../../constants';
import { SectionCard } from './SectionCard';

export const BackgroundStyleSection = ({ styleSettings, onUpdate }) => {
  const selectedBgColorObj = EYE_COMFORT_BG_COLORS.find(
    (c) => c.hex.toLowerCase() === (styleSettings.bgColor || '').toLowerCase()
  );

  return (
    <SectionCard title="배경 색상 & 스타일" icon={Palette}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-zinc-400">배경 타입</span>
        <div className="flex rounded-lg bg-[#0d0f13] p-0.5 border border-white/[0.07] text-[10.5px]">
          <button
            type="button"
            onClick={() => onUpdate({ bgType: 'solid' })}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              styleSettings.bgType === 'solid'
                ? 'bg-[#5ea881]/20 text-[#84dfb0] font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            단색
          </button>
          <button
            type="button"
            onClick={() => onUpdate({ bgType: 'gradient' })}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              styleSettings.bgType === 'gradient'
                ? 'bg-[#5ea881]/20 text-[#84dfb0] font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            그라데이션
          </button>
        </div>
      </div>

      {styleSettings.bgType !== 'gradient' ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <label className="relative w-8 h-8 rounded-xl overflow-hidden border border-white/20 cursor-pointer flex-shrink-0 shadow-sm">
              <input
                type="color"
                aria-label="배경 색상 선택"
                value={isValidHex(styleSettings.bgColor) ? styleSettings.bgColor : '#1b2621'}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdate({
                    bgColor: val,
                    bgType: 'solid',
                    themeMode: isDarkColor(val) ? 'dark' : 'light',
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
              aria-label="배경 HEX 코드"
              value={styleSettings.bgColor || '#1b2621'}
              onChange={(e) => {
                const val = e.target.value;
                onUpdate(
                  isValidHex(val)
                    ? { bgColor: val, bgType: 'solid', themeMode: isDarkColor(val) ? 'dark' : 'light' }
                    : { bgColor: val, bgType: 'solid' }
                );
              }}
              placeholder="#1b2621"
              className="flex-1 px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.09] text-zinc-100 font-mono text-xs focus:outline-none focus:border-[#5ea881]/60"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10.5px] text-zinc-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#71cf9d]" />
                <span>눈 건강 추천 12색</span>
              </span>
              {selectedBgColorObj && (
                <span className="text-[10.5px] text-[#71cf9d] font-medium truncate max-w-[120px]">
                  {selectedBgColorObj.name}
                </span>
              )}
            </div>
            <div className="grid grid-cols-6 gap-2">
              {EYE_COMFORT_BG_COLORS.map((color) => {
                const isSelected =
                  styleSettings.bgType === 'solid' &&
                  styleSettings.bgColor?.toLowerCase() === color.hex.toLowerCase();
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() =>
                      onUpdate({ bgColor: color.hex, bgType: 'solid', themeMode: color.type })
                    }
                    className={`w-full aspect-square rounded-xl transition-transform hover:scale-110 flex items-center justify-center relative cursor-pointer shadow-sm ${
                      isSelected
                        ? 'ring-2 ring-[#71cf9d] ring-offset-2 ring-offset-[#14161c] scale-105'
                        : 'border border-white/[0.12] hover:border-white/30'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={`${color.name} (${color.hex}) - ${color.desc}`}
                    aria-label={color.name}
                  >
                    {isSelected && (
                      <Check
                        className={`w-3.5 h-3.5 stroke-[2.6] ${
                          color.type === 'dark' ? 'text-white' : 'text-zinc-950'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            {selectedBgColorObj && (
              <p className="text-[10.5px] text-zinc-500 mt-2 leading-snug">
                {selectedBgColorObj.desc}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <label className="text-[10.5px] text-zinc-400 block">추천 그라데이션</label>
          <div className="grid grid-cols-2 gap-1.5 max-h-60 overflow-y-auto pr-0.5">
            {GRADIENT_PRESETS.map((preset) => {
              const isSelected = styleSettings.gradientPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    onUpdate({
                      gradientPreset: preset.id,
                      bgType: 'gradient',
                      themeMode: preset.isDark ? 'dark' : 'light',
                    })
                  }
                  className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'border-[#5ea881]/50 bg-[#5ea881]/15 text-[#84dfb0] font-medium'
                      : 'border-white/[0.06] bg-white/[0.025] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-lg flex-shrink-0 border border-white/20 shadow-sm"
                    style={{ background: preset.css }}
                  />
                  <span className="truncate text-[10.5px]">{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </SectionCard>
  );
};
