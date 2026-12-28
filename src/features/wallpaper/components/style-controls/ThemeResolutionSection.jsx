import React from 'react';
import { Layers, Moon, Sun } from 'lucide-react';
import { RESOLUTIONS } from '../../constants';
import { SectionCard } from './SectionCard';

export const ThemeResolutionSection = ({ styleSettings, onUpdate, onApplyTheme }) => {
  return (
    <SectionCard title="테마 & 해상도" icon={Layers}>
      <div>
        <label className="text-[11px] font-medium text-zinc-400 block mb-2">
          테마 프리셋
        </label>
        <div className="grid grid-cols-2 gap-2">
          {/* Dark Theme Visual Card */}
          <button
            type="button"
            onClick={() => onApplyTheme('dark')}
            className={`p-2 rounded-xl border text-left transition-all cursor-pointer space-y-2 ${
              styleSettings.themeMode === 'dark'
                ? 'bg-[#5ea881]/[0.14] border-[#5ea881]/45 text-[#84dfb0] shadow-sm'
                : 'bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
            }`}
          >
            <div className="h-11 rounded-lg bg-[#1b2621] border border-white/10 p-1.5 flex flex-col justify-between overflow-hidden">
              <div className="w-8 h-1 rounded-full bg-[#71cf9d]/80" />
              <div className="flex-1 mt-1 rounded bg-[#141d19]/90 border border-white/10 p-1 grid grid-cols-3 gap-1">
                <div className="rounded-sm bg-[#5ea881]/35" />
                <div className="rounded-sm bg-[#5b95cb]/35" />
                <div className="rounded-sm bg-[#9d85cf]/35" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-0.5">
              <Moon className="w-3 h-3 text-[#71cf9d] flex-shrink-0" />
              <span className="text-[11px] font-medium truncate">눈 편한 다크</span>
            </div>
          </button>

          {/* Light Theme Visual Card */}
          <button
            type="button"
            onClick={() => onApplyTheme('light')}
            className={`p-2 rounded-xl border text-left transition-all cursor-pointer space-y-2 ${
              styleSettings.themeMode === 'light'
                ? 'bg-amber-500/[0.14] border-amber-400/45 text-amber-200 shadow-sm'
                : 'bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
            }`}
          >
            <div className="h-11 rounded-lg bg-[#f4efe6] border border-black/10 p-1.5 flex flex-col justify-between overflow-hidden">
              <div className="w-8 h-1 rounded-full bg-[#5e8072]/80" />
              <div className="flex-1 mt-1 rounded bg-[#fdfbf7] border border-black/[0.08] p-1 grid grid-cols-3 gap-1">
                <div className="rounded-sm bg-[#5ea881]/40" />
                <div className="rounded-sm bg-[#5b95cb]/40" />
                <div className="rounded-sm bg-[#d69b4c]/40" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-0.5">
              <Sun className="w-3 h-3 text-amber-400 flex-shrink-0" />
              <span className="text-[11px] font-medium truncate">저눈부심 라이트</span>
            </div>
          </button>
        </div>
      </div>

      <div className="pt-2 border-t border-white/[0.05]">
        <label className="text-[11px] font-medium text-zinc-400 block mb-2">
          출력 해상도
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
                className={`py-2 px-2.5 rounded-xl border text-left flex flex-col transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] shadow-sm'
                    : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono tabular-nums text-[11px] font-semibold">
                    {res.width}×{res.height}
                  </span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#71cf9d]" />}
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
