import React from 'react';
import { CreditCard, Sparkles, Check } from 'lucide-react';
import { isValidHex } from '@/shared/utils/colorUtils';
import { EYE_COMFORT_CARD_COLORS } from '../../constants';
import { SectionCard } from './SectionCard';

export const CardStyleSection = ({ styleSettings, onUpdate }) => {
  const selectedCardColorObj = EYE_COMFORT_CARD_COLORS.find(
    (c) => c.hex.toLowerCase() === (styleSettings.cardBgColor || '').toLowerCase()
  );
  const currentOpacity = styleSettings.cardOpacity ?? styleSettings.glassOpacity ?? 75;

  return (
    <SectionCard title="카드 & 효과" icon={CreditCard}>
      <div className="space-y-2">
        <span className="text-[11px] font-medium text-zinc-400 block">카드 배경 색상</span>
        <div className="flex items-center gap-2">
          <label className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 cursor-pointer flex-shrink-0 shadow-xs">
            <input
              type="color"
              value={isValidHex(styleSettings.cardBgColor) ? styleSettings.cardBgColor : '#16211c'}
              onChange={(e) => onUpdate({ cardBgColor: e.target.value })}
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
            onChange={(e) => onUpdate({ cardBgColor: e.target.value })}
            placeholder="#16211c"
            className="flex-1 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 font-mono text-xs focus:outline-none focus:border-[#5ea881]/60"
          />
        </div>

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
                  onClick={() => onUpdate({ cardBgColor: color.hex })}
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

      {/* Card Opacity */}
      <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">카드 불투명도</span>
          <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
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
          className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
        />
        <div className="grid grid-cols-4 gap-1 text-[10px]">
          {[40, 60, 80, 100].map((op) => (
            <button
              key={op}
              type="button"
              onClick={() => onUpdate({ cardOpacity: op, glassOpacity: op })}
              className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                currentOpacity === op
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                  : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {op}%
            </button>
          ))}
        </div>
      </div>

      {/* Glass Blur */}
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
          onChange={(e) => onUpdate({ glassBlur: Number(e.target.value) })}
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
              onClick={() => onUpdate({ fontFamily: f.val })}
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
              onClick={() => onUpdate({ borderRadius: r.val })}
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
  );
};
