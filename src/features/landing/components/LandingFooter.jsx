import React from 'react';
import { LayoutTemplate } from 'lucide-react';

export const LandingFooter = ({ onNavigate, onOpenStudio }) => {
  const handleLinkClick = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#090a0d] text-xs select-none">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/[0.06]">
          {/* Brand Description */}
          <div className="md:col-span-6 space-y-3">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5ea881]/25 to-[#5ea881]/5 border border-[#5ea881]/35 flex items-center justify-center text-[#71cf9d]">
                <LayoutTemplate className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-sm tracking-tight text-zinc-100">
                DeskCanvas
              </span>
            </a>
            <p className="text-zinc-500 leading-relaxed max-w-sm">
              주간 스케줄과 할 일 대시보드를 고해상도 데스크톱 바탕화면으로 제작하고, 브라우저 로컬 및 Google Drive로 안전하게 관리하는 스튜디오 웹 앱입니다.
            </p>
          </div>

          {/* Product Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              제품
            </div>
            <ul className="space-y-2 text-zinc-500">
              <li>
                <a
                  href="/app"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onOpenStudio();
                  }}
                  className="hover:text-zinc-200 transition-colors"
                >
                  DeskCanvas 스튜디오
                </a>
              </li>
              <li>
                <a
                  href="/#features"
                  onClick={(e) => handleLinkClick(e, '/#features')}
                  className="hover:text-zinc-200 transition-colors"
                >
                  주요 기능
                </a>
              </li>
              <li>
                <a
                  href="/#workflow"
                  onClick={(e) => handleLinkClick(e, '/#workflow')}
                  className="hover:text-zinc-200 transition-colors"
                >
                  사용 흐름
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Policy Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              정책 및 약관
            </div>
            <ul className="space-y-2 text-zinc-500">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handleLinkClick(e, '/privacy')}
                  className="hover:text-[#84dfb0] transition-colors font-medium text-zinc-300"
                >
                  개인정보처리방침
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => handleLinkClick(e, '/terms')}
                  className="hover:text-[#84dfb0] transition-colors font-medium text-zinc-300"
                >
                  서비스 이용약관
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
          <span>© {new Date().getFullYear()} DeskCanvas. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              className="hover:text-zinc-200 transition-colors"
            >
              개인정보처리방침
            </a>
            <span className="text-zinc-700">·</span>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              className="hover:text-zinc-200 transition-colors"
            >
              서비스 이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
