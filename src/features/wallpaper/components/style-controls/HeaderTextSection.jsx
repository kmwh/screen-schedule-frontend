import React from 'react';
import { Type } from 'lucide-react';
import { SectionCard } from './SectionCard';

const ToggleSwitch = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={onChange}
    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer border ${
      checked
        ? 'bg-[#5ea881] border-[#71cf9d]/60'
        : 'bg-white/[0.07] border-white/[0.1]'
    }`}
  >
    <span
      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-150 ${
        checked ? 'translate-x-[17px]' : 'translate-x-[2px]'
      }`}
    />
  </button>
);

export const HeaderTextSection = ({ styleSettings, onUpdate }) => {
  const isTitleOn = styleSettings.showTitle ?? true;
  const isSubtitleOn = styleSettings.showSubtitle ?? styleSettings.showQuote ?? true;

  return (
    <SectionCard title="헤더 텍스트" icon={Type}>
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11.5px] font-medium text-zinc-200 block">메인 타이틀</span>
            <span className="text-[10px] text-zinc-500">바탕화면 위젯 상단 제목</span>
          </div>
          <ToggleSwitch
            checked={isTitleOn}
            onChange={() => onUpdate({ showTitle: !isTitleOn })}
            label="메인 타이틀 표시 전환"
          />
        </div>
        {isTitleOn && (
          <input
            type="text"
            value={styleSettings.wallpaperTitle ?? 'WEEKLY FOCUS'}
            onChange={(e) => onUpdate({ wallpaperTitle: e.target.value })}
            placeholder="타이틀 입력..."
            className="w-full px-2.5 py-1.5 bg-white/[0.03] border border-white/[0.09] rounded-lg text-zinc-100 text-xs focus:outline-none focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/25 transition-all"
          />
        )}
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11.5px] font-medium text-zinc-200 block">서브타이틀 / 문구</span>
            <span className="text-[10px] text-zinc-500">타이틀 아래 짧은 다짐 문구</span>
          </div>
          <ToggleSwitch
            checked={isSubtitleOn}
            onChange={() => onUpdate({ showSubtitle: !isSubtitleOn, showQuote: !isSubtitleOn })}
            label="서브타이틀 표시 전환"
          />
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
            className="w-full px-2.5 py-1.5 bg-white/[0.03] border border-white/[0.09] rounded-lg text-zinc-100 text-xs focus:outline-none focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/25 transition-all"
          />
        )}
      </div>
    </SectionCard>
  );
};
