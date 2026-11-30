import React from 'react';
import { Layers, Moon, Sun } from 'lucide-react';
import { RESOLUTIONS } from '../../constants';
import { SectionCard } from './SectionCard';

export const ThemeResolutionSection = ({ styleSettings, onUpdate, onApplyTheme }) => {
  return (
    <SectionCard title="테마 & 해상도" icon={Layers}>
      <div>
        <label className="text-[11px] font-medium text-zinc-400 block mb-1.5">
          테마 프리셋
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onApplyTheme('dark')}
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
            onClick={() => onApplyTheme('light')}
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
                  onUpdate({ resolutionWidth: res.width, resolutionHeight: res.height })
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
                <span className="text-[10px] text-zinc-500 truncate mt-0.5">{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
};
