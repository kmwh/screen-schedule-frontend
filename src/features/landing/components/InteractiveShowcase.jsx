import React, { useState } from 'react';
import {
  Calendar,
  CheckSquare,
  Check,
  Monitor,
  ArrowRight,
  Sparkles,
  Folder,
} from 'lucide-react';
import { DeskCanvasLogo } from '@/shared/components/DeskCanvasLogo';

const DEMO_THEMES = [
  {
    id: 'sage',
    label: '캄 세이지',
    swatch: '#1b2621',
    bg: 'linear-gradient(135deg, #1b2621 0%, #24332c 55%, #151e1a 100%)',
    cardBg: 'rgba(20, 31, 26, 0.84)',
    cardBorder: 'rgba(255, 255, 255, 0.09)',
    isDark: true,
    accent: '#71cf9d',
  },
  {
    id: 'navy',
    label: '미드나잇',
    swatch: '#171c28',
    bg: 'linear-gradient(135deg, #151924 0%, #1f2738 55%, #12151f 100%)',
    cardBg: 'rgba(22, 27, 38, 0.85)',
    cardBorder: 'rgba(255, 255, 255, 0.09)',
    isDark: true,
    accent: '#7aa9e0',
  },
  {
    id: 'oatmeal',
    label: '웜 오트밀',
    swatch: '#f4efe6',
    bg: 'linear-gradient(135deg, #f5f0e6 0%, #eae2d2 100%)',
    cardBg: 'rgba(253, 251, 247, 0.88)',
    cardBorder: 'rgba(60, 50, 40, 0.09)',
    isDark: false,
    accent: '#54806c',
  },
];

const DEMO_DAYS = ['월', '화', '수', '목', '금'];

const DEMO_EVENTS = [
  { id: 'e1', colStart: 1, colSpan: 3, top: '12%', height: '24%', title: '데일리 스탠드업', time: '09:30–10:30', color: '#5b95cb' },
  { id: 'e2', colStart: 1, colSpan: 1, top: '44%', height: '38%', title: '디자인 시스템', time: '14:00–16:00', color: '#9d85cf' },
  { id: 'e3', colStart: 2, colSpan: 2, top: '48%', height: '34%', title: '핵심 기능 스프린트', time: '14:30–16:30', color: '#5ea881' },
  { id: 'e4', colStart: 4, colSpan: 1, top: '18%', height: '32%', title: '사용자 인터뷰', time: '10:00–11:30', color: '#d69b4c' },
  { id: 'e5', colStart: 5, colSpan: 1, top: '38%', height: '30%', title: '주간 회고 & 배포', time: '13:30–15:00', color: '#d97878' },
];

const INITIAL_DEMO_TODOS = [
  { id: 't1', section: 'Work & Projects', color: '#5b95cb', text: '바탕화면 4K PNG 출력 검증', done: true, priority: '높음' },
  { id: 't2', section: 'Work & Projects', color: '#5b95cb', text: '주간 스프린트 목표 정리', done: false, priority: '높음' },
  { id: 't3', section: 'Work & Projects', color: '#5b95cb', text: '클라이언트 피드백 문서화', done: false, priority: '보통' },
  { id: 't4', section: 'Habit & Routine', color: '#5ea881', text: '기상 직후 물 한 잔 마시기', done: true, priority: '보통' },
  { id: 't5', section: 'Habit & Routine', color: '#5ea881', text: '오후 30분 산책 및 스트레칭', done: false, priority: '높음' },
  { id: 't6', section: 'Habit & Routine', color: '#5ea881', text: '취침 전 20분 독서', done: false, priority: '낮음' },
];

export const InteractiveShowcase = ({ onOpenStudio }) => {
  const [demoMode, setDemoMode] = useState('weekly');
  const [themeId, setThemeId] = useState('sage');
  const [placement, setPlacement] = useState('center'); // 'center' | 'right'
  const [demoTodos, setDemoTodos] = useState(INITIAL_DEMO_TODOS);

  const theme = DEMO_THEMES.find((t) => t.id === themeId) || DEMO_THEMES[0];
  const isDark = theme.isDark;

  const toggleDemoTodo = (id) => {
    setDemoTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const todoGroups = ['Work & Projects', 'Habit & Routine'].map((sectionName) => ({
    name: sectionName,
    items: demoTodos.filter((t) => t.section === sectionName),
  }));

  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-10 h-64 rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(94, 168, 129, 0.28), transparent 70%)',
        }}
      />

      <div className="relative rounded-2xl studio-card overflow-hidden border border-white/[0.1] shadow-2xl shadow-black/70">
        {/* Interactive Control Chrome Bar */}
        <div className="px-4 py-2.5 bg-[#111318] border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
            </div>

            {/* Mode Switcher */}
            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#0b0c0f] border border-white/[0.07] text-[11px]">
              <button
                type="button"
                onClick={() => setDemoMode('weekly')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  demoMode === 'weekly'
                    ? 'bg-[#5ea881]/[0.18] text-[#84dfb0] font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Calendar className="w-3 h-3" />
                <span>1주 스케줄</span>
              </button>
              <button
                type="button"
                onClick={() => setDemoMode('todo')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  demoMode === 'todo'
                    ? 'bg-[#5ea881]/[0.18] text-[#84dfb0] font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <CheckSquare className="w-3 h-3" />
                <span>할 일 대시보드</span>
              </button>
            </div>
          </div>

          {/* Live Theme & Placement Controls */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-1.5 bg-[#0b0c0f] border border-white/[0.07] rounded-lg px-2 py-1">
              <span className="text-[10.5px] text-zinc-500 mr-0.5">테마</span>
              {DEMO_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10.5px] transition-all cursor-pointer ${
                    themeId === t.id
                      ? 'bg-white/[0.1] text-zinc-100 font-medium'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/25"
                    style={{ backgroundColor: t.swatch }}
                  />
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-[#0b0c0f] border border-white/[0.07] text-[10.5px]">
              <button
                type="button"
                onClick={() => setPlacement('center')}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  placement === 'center'
                    ? 'bg-white/[0.1] text-zinc-100 font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                중앙 배치
              </button>
              <button
                type="button"
                onClick={() => setPlacement('right')}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  placement === 'right'
                    ? 'bg-white/[0.1] text-zinc-100 font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                우측 배치
              </button>
            </div>
          </div>
        </div>

        {/* Simulated 16:9 Desktop Monitor Canvas */}
        <div
          className="relative w-full aspect-[16/9] min-h-[300px] sm:min-h-[420px] p-4 sm:p-7 overflow-hidden transition-all duration-300 flex items-center"
          style={{ background: theme.bg }}
        >
          {/* Desktop Icon Silhouettes on Left (Visible when right-aligned to demonstrate desktop icon breathing room) */}
          <div
            aria-hidden="true"
            className={`hidden sm:flex flex-col gap-3.5 absolute left-6 top-7 transition-opacity duration-300 ${
              placement === 'right' ? 'opacity-80' : 'opacity-20'
            }`}
          >
            {['Projects', 'Assets', 'Notes'].map((folder) => (
              <div key={folder} className="flex flex-col items-center gap-1 w-14">
                <div
                  className={`w-9 h-8 rounded-lg flex items-center justify-center border ${
                    isDark
                      ? 'bg-white/[0.07] border-white/[0.12] text-zinc-300'
                      : 'bg-black/[0.05] border-black/[0.08] text-zinc-700'
                  }`}
                >
                  <Folder className="w-4 h-4" />
                </div>
                <span
                  className={`text-[9.5px] font-medium ${
                    isDark ? 'text-zinc-300/80' : 'text-zinc-700/80'
                  }`}
                >
                  {folder}
                </span>
              </div>
            ))}
          </div>

          {/* Floating Glass Wallpaper Widget */}
          <div
            className={`relative z-10 h-full flex flex-col transition-all duration-300 ease-out ${
              placement === 'right' ? 'w-full sm:w-[74%] ml-auto' : 'w-full sm:w-[92%] mx-auto'
            }`}
          >
            {/* Wallpaper Header */}
            <div className="flex items-end justify-between mb-2.5 px-1">
              <div>
                <div
                  className={`flex items-center gap-2 font-bold tracking-tight text-sm sm:text-base ${
                    isDark ? 'text-zinc-100' : 'text-zinc-900'
                  }`}
                >
                  <span
                    className="w-1 h-4 rounded-full"
                    style={{ backgroundColor: theme.accent }}
                  />
                  <span>{demoMode === 'weekly' ? 'WEEKLY FOCUS' : 'TODAY GOALS'}</span>
                </div>
                <p
                  className={`text-[10.5px] mt-0.5 ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  Stay focused, stay consistent
                </p>
              </div>
              <span
                className={`hidden sm:inline font-mono text-[10px] ${
                  isDark ? 'text-white/30' : 'text-black/35'
                }`}
              >
                3840 × 2160 · 4K UHD
              </span>
            </div>

            {/* Glass Widget Panel */}
            <div
              className="flex-1 min-h-0 rounded-xl border p-3 sm:p-4 backdrop-blur-md flex flex-col overflow-hidden shadow-xl transition-all duration-300"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              }}
            >
              {demoMode === 'weekly' ? (
                <div className="flex-1 min-h-0 flex flex-col">
                  <div
                    className={`grid grid-cols-5 pb-2 border-b text-center text-[11px] font-semibold ${
                      isDark
                        ? 'border-white/[0.07] text-zinc-300'
                        : 'border-black/[0.07] text-zinc-700'
                    }`}
                  >
                    {DEMO_DAYS.map((day, idx) => (
                      <div key={day} className="flex items-center justify-center gap-1">
                        <span className="font-mono text-[9.5px] opacity-60">
                          {['MON', 'TUE', 'WED', 'THU', 'FRI'][idx]}
                        </span>
                        <span>{day}</span>
                      </div>
                    ))}
                  </div>

                  <div className="relative flex-1 min-h-0 mt-2">
                    {/* Background 5-column lines */}
                    <div className="grid grid-cols-5 h-full absolute inset-0">
                      {DEMO_DAYS.map((d) => (
                        <div
                          key={d}
                          className={`border-r last:border-r-0 ${
                            isDark ? 'border-white/[0.05]' : 'border-black/[0.05]'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Event Blocks (Demonstrating Connected Multi-Day Spans!) */}
                    {DEMO_EVENTS.map((ev) => (
                      <div
                        key={ev.id}
                        style={{
                          left: `calc(${((ev.colStart - 1) / 5) * 100}% + 3px)`,
                          width: `calc(${(ev.colSpan / 5) * 100}% - 6px)`,
                          top: ev.top,
                          height: ev.height,
                          borderLeft: `3px solid ${ev.color}`,
                          backgroundColor: isDark ? `${ev.color}2b` : `${ev.color}22`,
                          borderColor: `${ev.color}55`,
                        }}
                        className="absolute rounded-md px-2 py-1 border flex flex-col justify-center overflow-hidden"
                      >
                        <span
                          className="font-mono text-[9px] font-semibold truncate leading-tight"
                          style={{ color: ev.color }}
                        >
                          {ev.time}
                        </span>
                        <span
                          className={`text-[10.5px] sm:text-[11.5px] font-semibold truncate leading-snug ${
                            isDark ? 'text-zinc-100' : 'text-zinc-900'
                          }`}
                        >
                          {ev.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto">
                  {todoGroups.map((group) => {
                    const remaining = group.items.filter((i) => !i.done).length;
                    const dotColor = group.items[0]?.color || '#5ea881';
                    return (
                      <div
                        key={group.name}
                        className={`rounded-lg p-3 border flex flex-col gap-2 ${
                          isDark
                            ? 'bg-white/[0.03] border-white/[0.06]'
                            : 'bg-black/[0.025] border-black/[0.06]'
                        }`}
                      >
                        <div
                          className={`flex items-center justify-between pb-1.5 border-b ${
                            isDark ? 'border-white/[0.06]' : 'border-black/[0.06]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: dotColor }}
                            />
                            <span
                              className={`text-xs font-semibold ${
                                isDark ? 'text-zinc-200' : 'text-zinc-800'
                              }`}
                            >
                              {group.name}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-zinc-500">
                            남음 {remaining}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          {group.items.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => toggleDemoTodo(item.id)}
                              className={`w-full text-left flex items-center gap-2 p-1.5 rounded-md transition-all cursor-pointer ${
                                item.done
                                  ? 'opacity-50'
                                  : isDark
                                  ? 'bg-white/[0.04] hover:bg-white/[0.08]'
                                  : 'bg-white/80 hover:bg-white'
                              }`}
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded flex items-center justify-center flex-shrink-0 transition-colors ${
                                  item.done
                                    ? 'bg-[#5ea881] text-zinc-950'
                                    : isDark
                                    ? 'border border-white/25'
                                    : 'border border-black/25'
                                }`}
                              >
                                {item.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                              </span>
                              <span
                                className={`text-[11px] flex-1 truncate ${
                                  item.done ? 'line-through text-zinc-500' : isDark ? 'text-zinc-200' : 'text-zinc-800'
                                }`}
                              >
                                {item.text}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Subtle Bottom Watermark inside Wallpaper */}
          <div
            className={`absolute bottom-1.5 left-5 right-5 flex items-center justify-between font-mono text-[9px] tracking-widest pointer-events-none ${
              isDark ? 'text-white/20' : 'text-black/25'
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <DeskCanvasLogo variant="mono" className="w-2.5 h-2.5 flex-shrink-0" />
              <span>DESKCANVAS</span>
            </span>
            <span>3840 × 2160</span>
          </div>
        </div>

        {/* Interactive Caption Footer */}
        <div className="px-4 py-2.5 bg-[#0f1116] border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 text-zinc-400">
            <Sparkles className="w-3.5 h-3.5 text-[#71cf9d] flex-shrink-0" />
            <span>
              {demoMode === 'todo'
                ? '항목을 직접 클릭해 완료 체크와 실시간 카운트를 체험해보세요.'
                : '상단의 모드·테마·배치 버튼을 눌러 바탕화면 변화를 바로 확인해보세요.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpenStudio(demoMode)}
            className="inline-flex items-center gap-1 text-[#71cf9d] hover:text-[#98ebc0] font-medium transition-colors cursor-pointer"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>실제 스튜디오에서 편집하기</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
