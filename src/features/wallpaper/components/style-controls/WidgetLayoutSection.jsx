import React from 'react';
import { LayoutGrid, Maximize2, Move } from 'lucide-react';
import { WIDGET_LAYOUT_PRESETS } from '../../constants';
import { SectionCard } from './SectionCard';

function sliderTrackStyle(value, min, max) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return {
    background: `linear-gradient(to right, #5ea881 0%, #71cf9d ${pct}%, rgba(255, 255, 255, 0.1) ${pct}%, rgba(255, 255, 255, 0.1) 100%)`,
  };
}

const SliderControl = ({
  icon: Icon,
  iconClassName,
  label,
  value,
  min,
  max,
  quickOptions,
  onChange,
}) => (
  <div className="space-y-2 pt-3 border-t border-white/[0.05]">
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-zinc-400 flex items-center gap-1.5">
        <Icon className={iconClassName} />
        <span>{label}</span>
      </span>
      <span className="font-mono tabular-nums text-zinc-200 text-[10.5px] bg-white/[0.05] px-1.5 py-0.5 rounded-md">
        {value}%
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={sliderTrackStyle(value, min, max)}
      className="studio-slider"
    />
    <div className={`grid gap-1 text-[10.5px] ${quickOptions.length === 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
      {quickOptions.map((opt) => (
        <button
          key={opt.val}
          type="button"
          onClick={() => onChange(opt.val)}
          className={`py-1 rounded-lg border text-center transition-colors cursor-pointer ${
            value === opt.val
              ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-medium'
              : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  </div>
);

const LayoutMiniPreview = ({ width, height, posX, posY, isSelected }) => {
  const availW = 88;
  const availH = 82;
  const boxW = (availW * width) / 100;
  const boxH = (availH * height) / 100;
  const left = 6 + ((availW - boxW) * posX) / 100;
  const top = 9 + ((availH - boxH) * posY) / 100;

  return (
    <div className="relative w-full aspect-[16/9] rounded-md bg-[#0b0d11] border border-white/[0.08] overflow-hidden mb-1.5">
      <div
        className={`absolute rounded-[3px] border transition-colors ${
          isSelected
            ? 'bg-[#5ea881]/35 border-[#71cf9d]/80'
            : 'bg-white/[0.12] border-white/25'
        }`}
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${boxW}%`,
          height: `${boxH}%`,
        }}
      />
    </div>
  );
};

export const WidgetLayoutSection = ({ styleSettings, onUpdate }) => {
  return (
    <SectionCard title="위젯 크기 및 위치" icon={LayoutGrid}>
      <div>
        <label className="text-[11px] font-medium text-zinc-400 block mb-2">
          화면 배치 프리셋
        </label>
        <div className="grid grid-cols-2 gap-2">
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
                className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#5ea881]/[0.14] border-[#5ea881]/45 text-[#84dfb0] shadow-sm'
                    : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
                }`}
              >
                <LayoutMiniPreview
                  width={preset.width}
                  height={preset.height}
                  posX={preset.posX}
                  posY={preset.posY}
                  isSelected={isSelected}
                />
                <div className="text-[11px] font-semibold leading-tight">{preset.label}</div>
                <div className="text-[9.5px] text-zinc-500 mt-0.5 truncate">{preset.desc}</div>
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
