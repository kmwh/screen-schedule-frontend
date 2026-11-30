import React from 'react';
import { Layers } from 'lucide-react';
import { SectionCard } from './SectionCard';

export const ModeOptionsSection = ({ mode, styleSettings, onUpdate }) => {
  if (mode === 'weekly') {
    const eventOpacity = styleSettings.scheduleEventOpacity ?? 100;
    return (
      <SectionCard title="스케줄 위젯 옵션" icon={Layers}>
        <div>
          <span className="text-zinc-400 block mb-1.5 text-[11px]">위젯 레이아웃 형태</span>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onUpdate({ scheduleViewType: 'timeline' })}
              className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                (styleSettings.scheduleViewType || 'timeline') === 'timeline'
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                  : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
              }`}
            >
              <div className="text-[11px] font-medium">시간표 타임라인</div>
              <div className="text-[9px] text-zinc-500 mt-0.5">정규 시간대 정렬</div>
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ scheduleViewType: 'card' })}
              className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                styleSettings.scheduleViewType === 'card'
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium shadow-xs'
                  : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
              }`}
            >
              <div className="text-[11px] font-medium">시간순 카드 목록</div>
              <div className="text-[9px] text-zinc-500 mt-0.5">컴팩트 순차 정렬</div>
            </button>
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-white/[0.04]">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-zinc-400">일정 블록 불투명도</span>
            <span className="font-mono text-zinc-200 text-[10px] bg-white/[0.04] px-1.5 py-0.5 rounded">
              {eventOpacity}%
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={eventOpacity}
            onChange={(e) => onUpdate({ scheduleEventOpacity: Number(e.target.value) })}
            className="w-full accent-[#5ea881] bg-white/10 rounded-lg cursor-pointer h-1"
          />
          <div className="grid grid-cols-4 gap-1 text-[10px]">
            {[40, 60, 80, 100].map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => onUpdate({ scheduleEventOpacity: op })}
                className={`py-0.5 rounded-md border text-center transition-colors cursor-pointer ${
                  eventOpacity === op
                    ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                    : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {op}%
              </button>
            ))}
          </div>
          <p className="text-[9.5px] text-zinc-500 leading-tight pt-0.5">
            100%는 배경 격자를 완전히 가리며, 낮추면 반투명해집니다.
          </p>
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard title="할 일 위젯 옵션" icon={Layers}>
      <div>
        <span className="text-zinc-400 block mb-1.5 text-[11px]">열 배치</span>
        <div className="grid grid-cols-3 gap-1">
          {[
            { label: '2열', val: 2 },
            { label: '3열', val: 3 },
            { label: '4열', val: 4 },
          ].map((col) => (
            <button
              key={col.val}
              type="button"
              onClick={() => onUpdate({ todoColumns: col.val })}
              className={`py-1 rounded-md border text-center text-[11px] transition-colors cursor-pointer ${
                styleSettings.todoColumns === col.val
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                  : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-white/[0.04]">
        <span className="text-zinc-400 block mb-1.5 text-[11px]">완료 항목 표시</span>
        <div className="grid grid-cols-3 gap-1">
          {[
            { label: '취소선', val: 'strike' },
            { label: '흐리게', val: 'dim' },
            { label: '숨김', val: 'hide' },
          ].map((st) => (
            <button
              key={st.val}
              type="button"
              onClick={() => onUpdate({ completedStyle: st.val })}
              className={`py-1 rounded-md border text-center text-[11px] transition-colors cursor-pointer ${
                styleSettings.completedStyle === st.val
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d] font-medium'
                  : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};
