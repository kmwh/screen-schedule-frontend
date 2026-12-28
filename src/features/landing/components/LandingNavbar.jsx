import React from 'react';
import { LayoutTemplate, ArrowRight } from 'lucide-react';

export const LandingNavbar = ({ onNavigate, onOpenStudio, currentPath = '/' }) => {
  const handleLinkClick = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0b0c0f]/80 backdrop-blur-md select-none">
      <div className="max-w-6xl mx-auto h-14 px-5 flex items-center justify-between gap-4">
        {/* Brand Wordmark (Matches Studio Sidebar) */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5ea881]/25 to-[#5ea881]/5 border border-[#5ea881]/35 flex items-center justify-center text-[#71cf9d] studio-bevel transition-transform group-hover:scale-105">
            <LayoutTemplate className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-semibold text-[13.5px] tracking-tight text-zinc-100">
              DeskCanvas
            </span>
            <span className="text-[9.5px] font-mono tracking-widest uppercase text-zinc-500">
              Studio
            </span>
          </div>
        </a>

        {/* Minimal Navigation (Linear / Vercel style) */}
        <nav className="hidden md:flex items-center gap-1 text-xs" aria-label="주요 메뉴">
          {[
            { label: '주요 기능', href: '/#features' },
            { label: '사용 흐름', href: '/#workflow' },
            { label: '개인정보처리방침', href: '/privacy' },
            { label: '서비스 약관', href: '/terms' },
          ].map((item) => {
            const isActive = currentPath === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#84dfb0] bg-[#5ea881]/10 font-medium'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <button
          type="button"
          onClick={() => onOpenStudio()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-b from-[#69b88e] to-[#549a75] hover:from-[#76c69c] hover:to-[#5ea881] text-zinc-950 text-xs font-semibold shadow-sm shadow-[#5ea881]/20 border border-[#8ce0b3]/30 transition-all active:scale-[0.98] cursor-pointer"
        >
          <span>스튜디오 시작하기</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.25]" />
        </button>
      </div>
    </header>
  );
};
