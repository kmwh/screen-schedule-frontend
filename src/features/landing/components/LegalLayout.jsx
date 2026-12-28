import React from 'react';
import { ArrowLeft, CalendarClock } from 'lucide-react';
import { LandingNavbar } from './LandingNavbar';
import { LandingFooter } from './LandingFooter';

export const LegalLayout = ({
  currentPath,
  badge,
  title,
  subtitle,
  effectiveDate,
  icon: Icon,
  highlights = [],
  onNavigate,
  onOpenStudio,
  children,
}) => {
  const handleBack = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="min-h-screen bg-[#0b0c0f] text-zinc-200 flex flex-col antialiased break-keep">
      <LandingNavbar
        onNavigate={onNavigate}
        onOpenStudio={onOpenStudio}
        currentPath={currentPath}
      />

      <main className="flex-1 py-12 sm:py-16 px-5">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Top Back Breadcrumb */}
          <div>
            <a
              href="/"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>랜딩 페이지로 돌아가기</span>
            </a>
          </div>

          {/* Document Header */}
          <div className="space-y-4 pb-7 border-b border-white/[0.07]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#5ea881]/[0.12] border border-[#5ea881]/30 text-[11px] font-mono text-[#84dfb0]">
                {Icon && <Icon className="w-3.5 h-3.5" />}
                <span>{badge}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                <CalendarClock className="w-3.5 h-3.5" />
                <span>시행일: {effectiveDate}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
              {title}
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">{subtitle}</p>
          </div>

          {/* Quick Summary Highlights */}
          {highlights.length > 0 && (
            <div className="rounded-2xl studio-card p-5 space-y-2.5 border border-[#5ea881]/25 bg-[#121619]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#71cf9d]">
                핵심 요약
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#71cf9d] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Legal Document Articles */}
          <article className="space-y-6 text-[13px] sm:text-sm text-zinc-300 leading-relaxed">
            {children}
          </article>
        </div>
      </main>

      <LandingFooter onNavigate={onNavigate} onOpenStudio={onOpenStudio} />
    </div>
  );
};

export const LegalSection = ({ number, title, children }) => (
  <section className="rounded-2xl studio-card p-5 sm:p-6 space-y-3">
    <h2 className="text-sm sm:text-[15px] font-semibold text-zinc-100 flex items-center gap-2">
      <span className="font-mono text-xs text-[#71cf9d] px-1.5 py-0.5 rounded-md bg-[#5ea881]/[0.12] border border-[#5ea881]/25">
        제{number}조
      </span>
      <span>{title}</span>
    </h2>
    <div className="space-y-2.5 text-zinc-400 text-xs sm:text-[13.5px] leading-relaxed">
      {children}
    </div>
  </section>
);
