import React from 'react';
import { PencilLine, Sliders, Download, ArrowRight, Calendar, CheckSquare } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: PencilLine,
    title: '일정과 할 일 입력',
    desc: '1주 시간표를 클릭·드래그해 채우거나 카테고리별 할 일을 빠르게 정리합니다. 변경 내용은 로컬에 즉시 자동 저장됩니다.',
  },
  {
    num: '02',
    icon: Sliders,
    title: '테마·위젯 배치 커스텀',
    desc: '다크·라이트 테마, 글래스 투명도, 서체를 고르고 16:9 미리보기 캔버스에서 위젯을 직접 드래그해 아이콘 여백을 맞춥니다.',
  },
  {
    num: '03',
    icon: Download,
    title: '고해상도 PNG 내보내기',
    desc: 'FHD부터 4K UHD까지 내 모니터 해상도를 선택하고 클릭 한 번으로 선명한 PNG 바탕화면을 다운로드합니다.',
  },
];

export const WorkflowSection = ({ onOpenStudio }) => {
  return (
    <section id="workflow" className="py-20 px-5 border-t border-white/[0.06] scroll-mt-14">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* 3-Step Flow */}
        <div>
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#71cf9d]">
              WORKFLOW
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
              세 단계로 완성하는 나만의 데스크톱
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl studio-card p-6 space-y-4 hover:border-white/[0.13] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs text-zinc-600 font-semibold">
                      STEP {step.num}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-zinc-100">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[12.5px] text-zinc-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final Conversion Banner */}
        <div className="relative rounded-3xl studio-card border border-[#5ea881]/25 p-8 sm:p-12 overflow-hidden text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(94, 168, 129, 0.16), transparent 68%)',
            }}
          />
          <div className="relative max-w-xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
              지금 바로 나만의 바탕화면을 만들어보세요
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              별도 가입이나 설치 없이 브라우저에서 즉시 시작할 수 있습니다.
              <br />
              단축키 <kbd className="studio-kbd">Alt</kbd> + <kbd className="studio-kbd">P</kbd>로 편집과 미리보기를 오가며 빠르게 완성해보세요.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenStudio('weekly')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#6ec297] to-[#539974] hover:from-[#7cd0a5] hover:to-[#5ea881] text-zinc-950 text-xs sm:text-sm font-semibold shadow-lg shadow-[#5ea881]/20 border border-[#96e6bc]/35 transition-all active:scale-[0.98] cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>1주 스케줄로 시작</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenStudio('todo')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-zinc-100 text-xs sm:text-sm font-medium transition-colors cursor-pointer studio-bevel"
              >
                <CheckSquare className="w-4 h-4 text-[#71cf9d]" />
                <span>할 일 대시보드로 시작</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
