import React from 'react';
import { Layers, CalendarRange, LayoutList } from 'lucide-react';
import { SectionCard } from './SectionCard';

function sliderTrackStyle(value, min, max) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return {
    background: `linear-gradient(to right, #5ea881 0%, #71cf9d ${pct}%, rgba(255, 255, 255, 0.1) ${pct}%, rgba(255, 255, 255, 0.1) 100%)`,
  };
}

export const ModeOptionsSection = ({ mode, styleSettings, onUpdate }) => {
  if (mode === 'weekly') {
    const eventOpacity = styleSettings.scheduleEventOpacity ?? 100;
    const isTimeline = (styleSettings.scheduleViewType || 'timeline') === 'timeline';

    return (
      <SectionCard title="스케줄 위젯 옵션" icon={Layers}>
        <div>
          <span className="text-zinc-400 block mb-2 text-[11px]">위젯 레이아웃 형태</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdate({ scheduleViewType: 'timeline' })}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                isTimeline
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] shadow-sm'
                  : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
              }`}
            >
              <CalendarRange className="w-4 h-4" />
              <div className="text-[11px] font-semibold">시간표 타임라인</div>
              <div className="text-[9.5px] text-zinc-500">정규 시간대 정렬</div>
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ scheduleViewType: 'card' })}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                !isTimeline
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] shadow-sm'
                  : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
              }`}
            >
              <LayoutList className="w-4 h-4" />
              <div className="text-[11px] font-semibold">시간순 카드 목록</div>
              <div className="text-[9.5px] text-zinc-500">컴팩트 순차 정렬</div>
            </button>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-white/[0.05]">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-zinc-400">일정 블록 불투명도</span>
            <span className="font-mono tabular-nums text-zinc-200 text-[10.5px] bg-white/[0.05] px-1.5 py-0.5 rounded-md">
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
            style={sliderTrackStyle(eventOpacity, 10, 100)}
            className="studio-slider"
          />
          <div className="grid grid-cols-4 gap-1 text-[10.5px]">
            {[40, 60, 80, 100].map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => onUpdate({ scheduleEventOpacity: op })}
                className={`py-1 rounded-lg border text-center font-mono tabular-nums transition-colors cursor-pointer ${
                  eventOpacity === op
                    ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-medium'
                    : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {op}%
              </button>
            ))}
          </div>
          <p className="text-[10px] text-zinc-500 leading-snug pt-0.5">
            100%는 배경 격자를 완전히 가리며, 낮추면 은은하게 비칩니다.
          </p>
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard title="할 일 위젯 옵션" icon={Layers}>
      <div>
        <span className="text-zinc-400 block mb-2 text-[11px]">열 배치</span>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: '2열', val: 2 },
            { label: '3열', val: 3 },
            { label: '4열', val: 4 },
          ].map((col) => (
            <button
              key={col.val}
              type="button"
              onClick={() => onUpdate({ todoColumns: col.val })}
              className={`py-1.5 rounded-xl border text-center text-[11px] transition-colors cursor-pointer ${
                styleSettings.todoColumns === col.val
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-semibold'
                  : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-white/[0.05]">
        <span className="text-zinc-400 block mb-2 text-[11px]">완료 항목 표시</span>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: '취소선', val: 'strike' },
            { label: '흐리게', val: 'dim' },
            { label: '숨김', val: 'hide' },
          ].map((st) => (
            <button
              key={st.val}
              type="button"
              onClick={() => onUpdate({ completedStyle: st.val })}
              className={`py-1.5 rounded-xl border text-center text-[11px] transition-colors cursor-pointer ${
                styleSettings.completedStyle === st.val
                  ? 'bg-[#5ea881]/15 border-[#5ea881]/45 text-[#84dfb0] font-semibold'
                  : 'bg-white/[0.025] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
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
