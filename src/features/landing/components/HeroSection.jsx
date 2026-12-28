import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Monitor, Zap } from 'lucide-react';
import { InteractiveShowcase } from './InteractiveShowcase';

export const HeroSection = ({ onOpenStudio, onNavigate }) => {
  return (
    <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 px-5 overflow-hidden">
      {/* Subtle Studio Dot-Grid & Ambient Sage Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.06) 1px, transparent 0)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 78%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(94, 168, 129, 0.35), transparent 72%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Linear-style Punchy Centered Editorial Hero */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5ea881]/[0.12] border border-[#5ea881]/30 text-[11.5px] text-[#84dfb0] font-medium studio-bevel">
            <Sparkles className="w-3.5 h-3.5 text-[#71cf9d]" />
            <span>가입 없이 무료 시작 · 4K UHD 1:1 PNG 즉시 출력</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-zinc-50 leading-[1.16] break-keep">
            바탕화면이 곧
            <br />
            <span className="bg-gradient-to-r from-[#8ae4b5] via-[#68bb90] to-[#d9f5e6] bg-clip-text text-transparent">
              가장 조용한 생산성 대시보드
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto break-keep">
            1주 시간표와 할 일 목록을 눈이 편안한 다크·라이트 테마로 정교하게 디자인하세요.{' '}
            <br className="hidden sm:inline" />
            모니터 해상도와 아이콘 위치에 맞춘 고해상도 PNG 바탕화면이 1초 만에 완성됩니다.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenStudio()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-b from-[#6ec297] to-[#539974] hover:from-[#7cd0a5] hover:to-[#5ea881] text-zinc-950 font-semibold text-sm shadow-lg shadow-[#5ea881]/25 border border-[#96e6bc]/35 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>무료로 스튜디오 시작하기</span>
              <ArrowRight className="w-4 h-4 stroke-[2.3]" />
            </button>

            <a
              href="/#features"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#features');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-zinc-200 font-medium text-sm transition-colors studio-bevel"
            >
              <span>주요 기능 살펴보기</span>
            </a>
          </div>

          {/* Friction-Reducer Micro Trust Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[11.5px] text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#71cf9d]" />
              <span>설치·회원가입 불필요</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-[#71cf9d]" />
              <span>FHD · QHD · 4K · 16:10 지원</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#71cf9d]" />
              <span>브라우저 로컬 저장 · 선택적 Google Drive 백업</span>
            </span>
          </div>
        </div>

        {/* Product-as-Hero Interactive Sandbox */}
        <InteractiveShowcase onOpenStudio={onOpenStudio} />
      </div>
    </section>
  );
};
