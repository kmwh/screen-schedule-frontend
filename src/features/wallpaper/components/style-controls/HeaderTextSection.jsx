import React from 'react';
import { Type } from 'lucide-react';
import { SectionCard } from './SectionCard';

export const HeaderTextSection = ({ styleSettings, onUpdate }) => {
  const isTitleOn = styleSettings.showTitle ?? true;
  const isSubtitleOn = styleSettings.showSubtitle ?? styleSettings.showQuote ?? true;

  return (
    <SectionCard title="헤더 텍스트" icon={Type}>
      <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-zinc-200">메인 타이틀</span>
          <button
            type="button"
            onClick={() => onUpdate({ showTitle: !isTitleOn })}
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
            onChange={(e) => onUpdate({ wallpaperTitle: e.target.value })}
            placeholder="타이틀 입력..."
            className="w-full px-2.5 py-1.5 bg-white/[0.03] border border-white/[0.08] rounded-md text-zinc-200 text-xs focus:outline-none focus:border-[#5ea881]/60"
          />
        )}
      </div>

      <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-zinc-200">서브타이틀 / 문구</span>
          <button
            type="button"
            onClick={() => onUpdate({ showSubtitle: !isSubtitleOn, showQuote: !isSubtitleOn })}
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
              onUpdate({ wallpaperSubtitle: e.target.value, quoteText: e.target.value })
            }
            placeholder="서브 문구 입력..."
            className="w-full px-2.5 py-1.5 bg-white/[0.03] border border-white/[0.08] rounded-md text-zinc-200 text-xs focus:outline-none focus:border-[#5ea881]/60"
          />
        )}
      </div>
    </SectionCard>
  );
};
