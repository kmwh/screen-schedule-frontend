import React from 'react';
import {
  CalendarRange,
  Monitor,
  Palette,
  CheckSquare,
  Cloud,
  ShieldCheck,
  Move,
} from 'lucide-react';
import { COLOR_TAGS } from '@/shared/constants/colors';

const RESOLUTIONS_SPEC = [
  { name: 'FHD', size: '1920 × 1080', ratio: '16:9' },
  { name: 'QHD', size: '2560 × 1440', ratio: '16:9' },
  { name: '4K UHD', size: '3840 × 2160', ratio: '16:9', highlight: true },
  { name: 'WUXGA', size: '1920 × 1200', ratio: '16:10' },
];

export const BentoFeaturesSection = () => {
  return (
    <section id="features" className="py-20 px-5 border-t border-white/[0.06] scroll-mt-14">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#71cf9d]">
            <span>FEATURES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 leading-tight">
            복잡한 편집 도구 없이도
            <br />
            스튜디오 수준의 완성도를 만듭니다
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            일정 관리, 할 일 정리, 감각적인 스타일 커스터마이징, 고해상도 PNG 출력까지 하나의 작업 공간에 담았습니다.
          </p>
        </div>

        {/* Asymmetric Bento Grid (Linear / Vercel Benchmark) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Card 1: 7-col Schedule Engine */}
          <div className="md:col-span-7 rounded-2xl studio-card p-6 flex flex-col justify-between gap-6 group hover:border-white/[0.13] transition-colors">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
                <CalendarRange className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight pt-1">
                4방향 드래그 리사이즈 & 연속 요일 자동 병합
              </h3>
              <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                빈 타임라인을 드래그해 15분 단위로 빠르게 일정을 만들고, 상·하·좌·우 모서리를 끌어 시간과 요일 범위를 직관적으로 조절하세요. 여러 시간표를 탭으로 나눠 관리할 수 있습니다.
              </p>
            </div>

            {/* Mini Timetable Visual Specimen */}
            <div className="rounded-xl bg-[#0c0e12] border border-white/[0.07] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-[10.5px] text-zinc-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-[#5ea881]/15 text-[#84dfb0] border border-[#5ea881]/30">
                    기본 스케줄
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/[0.03] text-zinc-500 border border-white/[0.05]">
                    시험 기간
                  </span>
                </div>
                <span>15m SNAP</span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 text-[10px]">
                <div className="col-span-3 rounded-lg bg-[#5b95cb]/20 border border-[#5b95cb]/45 border-l-[3px] border-l-[#5b95cb] px-2.5 py-2 flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[#7cb1e0] text-[9.5px]">09:30–11:00</div>
                    <div className="text-zinc-100 font-medium">월–수 연결 집중 블록</div>
                  </div>
                  <Move className="w-3 h-3 text-zinc-400" />
                </div>
                <div className="col-span-2 rounded-lg bg-[#5ea881]/20 border border-[#5ea881]/45 border-l-[3px] border-l-[#5ea881] px-2.5 py-2">
                  <div className="font-mono text-[#71cf9d] text-[9.5px]">10:00–12:00</div>
                  <div className="text-zinc-100 font-medium truncate">목–금 스프린트</div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: 5-col 1:1 High-Res Export */}
          <div className="md:col-span-5 rounded-2xl studio-card p-6 flex flex-col justify-between gap-6 hover:border-white/[0.13] transition-colors">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
                <Monitor className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight pt-1">
                1:1 픽셀 정밀 고해상도 PNG 출력
              </h3>
              <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                미리보기와 내보내기 엔진이 동일한 좌표 공식을 공유합니다. 4K UHD에서도 글자 뭉개짐이나 잘림 없이 선명하게 저장됩니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {RESOLUTIONS_SPEC.map((res) => (
                <div
                  key={res.name}
                  className={`p-2.5 rounded-xl border ${
                    res.highlight
                      ? 'bg-[#5ea881]/[0.12] border-[#5ea881]/35'
                      : 'bg-[#0c0e12] border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold ${
                        res.highlight ? 'text-[#84dfb0]' : 'text-zinc-200'
                      }`}
                    >
                      {res.name}
                    </span>
                    <span className="text-[9.5px] font-mono text-zinc-500">{res.ratio}</span>
                  </div>
                  <div className="font-mono tabular-nums text-[11px] text-zinc-400 mt-1">
                    {res.size}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: 4-col Eye-Comfort Palette & Glass */}
          <div className="md:col-span-4 rounded-2xl studio-card p-6 flex flex-col justify-between gap-5 hover:border-white/[0.13] transition-colors">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
                <Palette className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight pt-1">
                눈 편한 저자극 컬러 & 글래스 효과
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                장시간 모니터를 봐도 피로가 적은 12색 배경·카드 팔레트, 18종 그라데이션, 블러·투명도·서체(고딕·명조·모노·인터)를 자유롭게 조합합니다.
              </p>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {COLOR_TAGS.slice(0, 8).map((c) => (
                <span
                  key={c.id}
                  className="w-6 h-6 rounded-lg border border-white/15 shadow-sm"
                  style={{ backgroundColor: c.dot }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Card 4: 4-col Keyboard-first Todo */}
          <div className="md:col-span-4 rounded-2xl studio-card p-6 flex flex-col justify-between gap-5 hover:border-white/[0.13] transition-colors">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
                <CheckSquare className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight pt-1">
                키보드 퍼스트 할 일 대시보드
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                최대 6개의 카테고리 섹션에서 <kbd className="studio-kbd">Enter</kbd> 한 번으로 할 일을 추가하고, 우선순위와 2~4열 레이아웃·완료 표시 방식을 맞춤 설정하세요.
              </p>
            </div>

            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#0c0e12] border border-white/[0.06] text-[11px] font-mono">
              <span className="text-zinc-400">진행률</span>
              <div className="flex items-center gap-2">
                <div className="w-20 h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-[#71cf9d]" />
                </div>
                <span className="text-[#71cf9d]">67%</span>
              </div>
            </div>
          </div>

          {/* Card 5: 4-col Privacy & Optional Google Drive Sync */}
          <div className="md:col-span-4 rounded-2xl studio-card p-6 flex flex-col justify-between gap-5 hover:border-white/[0.13] transition-colors">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#5ea881]/15 border border-[#5ea881]/30 flex items-center justify-center text-[#71cf9d]">
                <Cloud className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight pt-1">
                서버 없는 프라이버시 & Google Drive 백업
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                작성한 모든 데이터는 브라우저에 즉시 저장됩니다. 원할 때만 Google Drive의 전용 <code className="font-mono text-zinc-300">deskcanvas</code> 폴더로 안전하게 동기화하세요.
              </p>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0c0e12] border border-white/[0.06] text-[11px] text-zinc-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#71cf9d] flex-shrink-0" />
              <span className="truncate font-mono text-[10.5px]">scope: drive.file (최소 권한)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
