import React from 'react';
import { CreditCard, Sparkles, Check } from 'lucide-react';
import { isDarkColor, isValidHex } from '@/shared/utils/colorUtils';
import { EYE_COMFORT_CARD_COLORS } from '../../constants';
import { SectionCard } from './SectionCard';

function sliderTrackStyle(value, min, max) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return {
    background: `linear-gradient(to right, #5ea881 0%, #71cf9d ${pct}%, rgba(255, 255, 255, 0.1) ${pct}%, rgba(255, 255, 255, 0.1) 100%)`,
  };
}

export const CardStyleSection = ({ styleSettings, onUpdate }) => {
  const selectedCardColorObj = EYE_COMFORT_CARD_COLORS.find(
    (c) => c.hex.toLowerCase() === (styleSettings.cardBgColor || '').toLowerCase()
  );
  const currentOpacity = styleSettings.cardOpacity ?? styleSettings.glassOpacity ?? 75;
  const currentBlur = styleSettings.glassBlur ?? 16;

  const updateCardColor = (hex) => {
    if (isValidHex(hex)) {
      onUpdate({
        cardBgColor: hex,
        borderColor: isDarkColor(hex)
          ? 'rgba(255, 255, 255, 0.08)'
          : 'rgba(60, 50, 40, 0.09)',
      });
    } else {
      onUpdate({ cardBgColor: hex });
    }
  };

  return (
    <SectionCard title="카드 & 타이포그래피" icon={CreditCard}>
      <div className="space-y-2.5">
        <span className="text-[11px] font-medium text-zinc-400 block">카드 배경 색상</span>
        <div className="flex items-center gap-2">
          <label className="relative w-8 h-8 rounded-xl overflow-hidden border border-white/20 cursor-pointer flex-shrink-0 shadow-sm">
            <input
              type="color"
              aria-label="카드 배경 색상 선택"
              value={isValidHex(styleSettings.cardBgColor) ? styleSettings.cardBgColor : '#16211c'}
              onChange={(e) => updateCardColor(e.target.value)}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
            />
            <span
              className="block w-full h-full"
              style={{ backgroundColor: styleSettings.cardBgColor || '#16211c' }}
            />
          </label>
          <input
            type="text"
            aria-label="카드 배경 HEX 코드"
            value={styleSettings.cardBgColor || '#16211c'}
            onChange={(e) => updateCardColor(e.target.value)}
            placeholder="#16211c"
            className="flex-1 px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.09] text-zinc-100 font-mono text-xs focus:outline-none focus:border-[#5ea881]/60"
          />
        </div>

        <div className="pt-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10.5px] text-zinc-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#71cf9d]" />
              <span>눈 건강 카드 12색</span>
            </span>
            {selectedCardColorObj && (
              <span className="text-[10.5px] text-[#71cf9d] font-medium truncate max-w-[120px]">
                {selectedCardColorObj.name}
              </span>
            )}
          </div>
          <div className="grid grid-cols-6 gap-2">
            {EYE_COMFORT_CARD_COLORS.map((color) => {
              const isSelected =
                styleSettings.cardBgColor?.toLowerCase() === color.hex.toLowerCase();
              const updateCardColor = (hex) => {
    if (isValidHex(hex)) {
      onUpdate({
        cardBgColor: hex,
        borderColor: isDarkColor(hex)
          ? 'rgba(255, 255, 255, 0.08)'
          : 'rgba(60, 50, 40, 0.09)',
      });
    } else {
      onUpdate({ cardBgColor: hex });
    }
  };

  return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => updateCardColor(color.hex)}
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
        </div>
      </div>

      {/* Card Opacity */}
      <div className="space-y-2 pt-3 border-t border-white/[0.05]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">카드 불투명도</span>
          <span className="font-mono tabular-nums text-zinc-200 text-[10.5px] bg-white/[0.05] px-1.5 py-0.5 rounded-md">
            {currentOpacity}%
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={currentOpacity}
          onChange={(e) => {
            const val = Number(e.target.value);
            onUpdate({ cardOpacity: val, glassOpacity: val });
          }}
          style={sliderTrackStyle(currentOpacity, 10, 100)}
          className="studio-slider"
        />
        <div className="grid grid-cols-4 gap-1 text-[10.5px]">
          {[40, 60, 80, 100].map((op) => (
            <button
              key={op}
              type="button"
              onClick={() => onUpdate({ cardOpacity: op, glassOpacity: op })}
              className={`py-1 rounded-lg border text-center font-mono tabular-nums transition-colors cursor-pointer ${
                currentOpacity === op
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-medium'
                  : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {op}%
            </button>
          ))}
        </div>
      </div>

      {/* Glass Blur */}
      <div className="space-y-2 pt-3 border-t border-white/[0.05]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">배경 블러 (Glass Blur)</span>
          <span className="font-mono tabular-nums text-zinc-200 text-[10.5px] bg-white/[0.05] px-1.5 py-0.5 rounded-md">
            {currentBlur}px
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="32"
          value={currentBlur}
          onChange={(e) => onUpdate({ glassBlur: Number(e.target.value) })}
          style={sliderTrackStyle(currentBlur, 0, 32)}
          className="studio-slider"
        />
      </div>

      {/* Typography with live specimen */}
      <div className="pt-3 border-t border-white/[0.05]">
        <span className="text-zinc-400 block mb-2 text-[11px]">서체 선택</span>
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: '고딕', val: 'gothic', cls: 'font-canvas-gothic' },
            { label: '명조', val: 'serif', cls: 'font-canvas-serif' },
            { label: '모노', val: 'mono', cls: 'font-canvas-mono' },
            { label: '인터', val: 'rounded', cls: 'font-canvas-rounded' },
          ].map((f) => (
            <button
              key={f.val}
              type="button"
              onClick={() => onUpdate({ fontFamily: f.val })}
              className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-0.5 ${
                styleSettings.fontFamily === f.val
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-medium'
                  : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
              }`}
            >
              <span className={`text-sm leading-none ${f.cls}`}>Aa</span>
              <span className="text-[10px] opacity-85">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Border Radius with visual corner previews */}
      <div className="pt-2">
        <span className="text-zinc-400 block mb-2 text-[11px]">모서리 둥글기</span>
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: '직각', val: 'none', corner: 'rounded-none' },
            { label: '작게', val: 'md', corner: 'rounded-sm' },
            { label: '기본', val: 'xl', corner: 'rounded-md' },
            { label: '크게', val: '3xl', corner: 'rounded-xl' },
          ].map((r) => {
            const isSelected = (styleSettings.borderRadius || 'xl') === r.val;
            const updateCardColor = (hex) => {
    if (isValidHex(hex)) {
      onUpdate({
        cardBgColor: hex,
        borderColor: isDarkColor(hex)
          ? 'rgba(255, 255, 255, 0.08)'
          : 'rgba(60, 50, 40, 0.09)',
      });
    } else {
      onUpdate({ cardBgColor: hex });
    }
  };

  return (
              <button
                key={r.val}
                type="button"
                onClick={() => onUpdate({ borderRadius: r.val })}
                className={`py-1.5 px-1 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  isSelected
                    ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-medium'
                    : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
                }`}
              >
                <span
                  className={`w-4 h-4 border-t-2 border-l-2 ${r.corner} ${
                    isSelected ? 'border-[#71cf9d]' : 'border-zinc-500'
                  }`}
                />
                <span className="text-[10px]">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
};
