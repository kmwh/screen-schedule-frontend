import React from 'react';
import { LayoutGrid, Maximize2, Move } from 'lucide-react';
import { WIDGET_LAYOUT_PRESETS } from '../../constants';
import { SectionCard } from './SectionCard';

const SliderControl = ({ icon: Icon, iconClassName, label, value, min, max, quickOptions, onChange }) => (
  <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-zinc-400 flex items-center gap-1">
        <Icon className={iconClassName} />
        <span>{label}</span>
      </span>
      <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
        {value}%
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
    />
    <div className={`grid gap-1 text-[10px] ${quickOptions.length === 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
      {quickOptions.map((opt) => (
        <button
          key={opt.val}
          type="button"
          onClick={() => onChange(opt.val)}
          className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
            value === opt.val
              ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
              : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  </div>
);

export const WidgetLayoutSection = ({ styleSettings, onUpdate }) => {
  return (
    <SectionCard title="위젯 크기 및 위치" icon={LayoutGrid}>
      <div>
        <label className="text-[10px] text-zinc-400 block mb-1.5">배치 프리셋</label>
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
                  onUpdate({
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
                <div className="text-[11px] font-medium leading-tight">{preset.label}</div>
                <div className="text-[9px] text-zinc-500 mt-0.5 truncate">{preset.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      <SliderControl
        icon={Maximize2}
        iconClassName="w-3 h-3 text-zinc-500"
        label="너비 (Width)"
        value={styleSettings.widgetWidth ?? 92}
        min={50}
        max={100}
        quickOptions={[
          { label: '66%', val: 66 },
          { label: '76%', val: 76 },
          { label: '92%', val: 92 },
          { label: '100%', val: 100 },
        ]}
        onChange={(val) => onUpdate({ widgetWidth: val, layoutPreset: 'custom' })}
      />

      <SliderControl
        icon={Maximize2}
        iconClassName="w-3 h-3 text-zinc-500 rotate-90"
        label="높이 (Height)"
        value={styleSettings.widgetHeight ?? 84}
        min={45}
        max={96}
        quickOptions={[
          { label: '68%', val: 68 },
          { label: '74%', val: 74 },
          { label: '84%', val: 84 },
          { label: '94%', val: 94 },
        ]}
        onChange={(val) => onUpdate({ widgetHeight: val, layoutPreset: 'custom' })}
      />

      <SliderControl
        icon={Move}
        iconClassName="w-3 h-3 text-zinc-500"
        label="가로 위치 (X)"
        value={styleSettings.widgetPosX ?? 50}
        min={0}
        max={100}
        quickOptions={[
          { label: '좌측', val: 0 },
          { label: '중앙', val: 50 },
          { label: '우측', val: 100 },
        ]}
        onChange={(val) => onUpdate({ widgetPosX: val, layoutPreset: 'custom' })}
      />

      <SliderControl
        icon={Move}
        iconClassName="w-3 h-3 text-zinc-500 rotate-90"
        label="세로 위치 (Y)"
        value={styleSettings.widgetPosY ?? 50}
        min={0}
        max={100}
        quickOptions={[
          { label: '상단', val: 0 },
          { label: '중앙', val: 50 },
          { label: '하단', val: 100 },
        ]}
        onChange={(val) => onUpdate({ widgetPosY: val, layoutPreset: 'custom' })}
      />
    </SectionCard>
  );
};
