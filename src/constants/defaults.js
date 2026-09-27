export const RESOLUTIONS = [
  { label: '1920 × 1080 (FHD)', width: 1920, height: 1080, aspect: '16:9' },
  { label: '2560 × 1440 (QHD 2K)', width: 2560, height: 1440, aspect: '16:9' },
  { label: '3840 × 2160 (UHD 4K)', width: 3840, height: 2160, aspect: '16:9' },
  { label: '1920 × 1200 (WUXGA)', width: 1920, height: 1200, aspect: '16:10' },
];

export const GRADIENT_PRESETS = [
  { id: 'midnight', name: '미드나잇 오닉스', css: 'linear-gradient(135deg, #090d16 0%, #111827 50%, #030712 100%)', isDark: true },
  { id: 'deep-space', name: '딥 스페이스', css: 'linear-gradient(135deg, #0b0f19 0%, #1e1b4b 60%, #0f172a 100%)', isDark: true },
  { id: 'aurora-borealis', name: '오로라 나이트', css: 'linear-gradient(135deg, #061e24 0%, #0d2838 50%, #151a3a 100%)', isDark: true },
  { id: 'cyber-slate', name: '사이버 슬레이트', css: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', isDark: true },
  { id: 'neon-twilight', name: '네온 트와일라잇', css: 'linear-gradient(135deg, #180d2b 0%, #2e1065 50%, #172554 100%)', isDark: true },
  { id: 'crimson-noir', name: '크림슨 느와르', css: 'linear-gradient(135deg, #1f0b12 0%, #2f101d 50%, #0c0a09 100%)', isDark: true },
  { id: 'emerald-dark', name: '에메랄드 포레스트', css: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #041f1a 100%)', isDark: true },
  { id: 'pure-dark', name: '모던 딥 블랙', css: 'linear-gradient(180deg, #0a0a0c 0%, #000000 100%)', isDark: true },
  { id: 'minimal-light', name: '미니멀 실버 (라이트)', css: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', isDark: false },
  { id: 'soft-sand', name: '소프트 샌드 (라이트)', css: 'linear-gradient(135deg, #fdfbf7 0%, #f3eee3 100%)', isDark: false },
];

export const COLOR_TAGS = [
  { id: 'blue', name: '블루', bg: 'bg-blue-500/20', border: 'border-blue-500/40', text: 'text-blue-300', dot: '#3b82f6', solidBg: '#1e3a8a', solidText: '#93c5fd' },
  { id: 'purple', name: '퍼플', bg: 'bg-purple-500/20', border: 'border-purple-500/40', text: 'text-purple-300', dot: '#a855f7', solidBg: '#581c87', solidText: '#d8b4fe' },
  { id: 'emerald', name: '에메랄드', bg: 'bg-emerald-500/20', border: 'border-emerald-500/40', text: 'text-emerald-300', dot: '#10b981', solidBg: '#064e3b', solidText: '#6ee7b7' },
  { id: 'amber', name: '앰버', bg: 'bg-amber-500/20', border: 'border-amber-500/40', text: 'text-amber-300', dot: '#f59e0b', solidBg: '#78350f', solidText: '#fcd34d' },
  { id: 'rose', name: '로즈', bg: 'bg-rose-500/20', border: 'border-rose-500/40', text: 'text-rose-300', dot: '#f43f5e', solidBg: '#881337', solidText: '#fda4af' },
  { id: 'cyan', name: '시안', bg: 'bg-cyan-500/20', border: 'border-cyan-500/40', text: 'text-cyan-300', dot: '#06b6d4', solidBg: '#164e63', solidText: '#67e8f9' },
  { id: 'indigo', name: '인디고', bg: 'bg-indigo-500/20', border: 'border-indigo-500/40', text: 'text-indigo-300', dot: '#6366f1', solidBg: '#312e81', solidText: '#a5b4fc' },
  { id: 'slate', name: '슬레이트', bg: 'bg-slate-500/20', border: 'border-slate-500/40', text: 'text-slate-300', dot: '#94a3b8', solidBg: '#1e293b', solidText: '#cbd5e1' },
];

export const DAYS_OF_WEEK = [
  { key: 'mon', label: '월요일', short: '월', en: 'MON' },
  { key: 'tue', label: '화요일', short: '화', en: 'TUE' },
  { key: 'wed', label: '수요일', short: '수', en: 'WED' },
  { key: 'thu', label: '목요일', short: '목', en: 'THU' },
  { key: 'fri', label: '금요일', short: '금', en: 'FRI' },
  { key: 'sat', label: '토요일', short: '토', en: 'SAT' },
  { key: 'sun', label: '일요일', short: '일', en: 'SUN' },
];

export const DEFAULT_SCHEDULE_DATA = {
  startHour: 9,
  endHour: 22,
  items: [
    { id: 'sch-1', day: 'mon', start: '10:00', end: '11:30', title: '주간 스프린트 회의', tag: 'blue', note: '프로젝트 킥오프 & 우선순위 체크' },
    { id: 'sch-2', day: 'mon', start: '14:00', end: '16:00', title: '디자인 시스템 리팩토링', tag: 'purple', note: '컴포넌트 라이브러리 고도화' },
    { id: 'sch-3', day: 'tue', start: '10:30', end: '12:00', title: '클라이언트 싱크 미팅', tag: 'amber', note: '마일스톤 진행상황 공유' },
    { id: 'sch-4', day: 'tue', start: '15:00', end: '17:30', title: '신규 기능 아키텍처 설계', tag: 'emerald', note: '상태관리 및 렌더링 최적화' },
    { id: 'sch-5', day: 'wed', start: '11:00', end: '12:30', title: '프론트엔드 코드 리뷰', tag: 'cyan', note: 'PR 검토 및 단위 테스트' },
    { id: 'sch-6', day: 'wed', start: '16:00', end: '18:00', title: '딥러닝 논문 세미나', tag: 'indigo', note: '최신 AI 트렌드 리서치' },
    { id: 'sch-7', day: 'thu', start: '09:30', end: '11:30', title: '코어 엔진 모듈 구현', tag: 'emerald', note: '성능 벤치마크 테스트' },
    { id: 'sch-8', day: 'thu', start: '14:00', end: '16:00', title: 'UX 사용성 인터뷰 분석', tag: 'rose', note: '피드백 바탕 개선점 도출' },
    { id: 'sch-9', day: 'fri', start: '11:00', end: '12:00', title: '팀 전체 주간 결산', tag: 'blue', note: '성과 및 차주 목표 확인' },
    { id: 'sch-10', day: 'fri', start: '16:30', end: '18:00', title: '주간 릴리즈 배포', tag: 'rose', note: '스테이징 테스트 후 프로덕션' },
    { id: 'sch-11', day: 'sat', start: '10:00', end: '12:00', title: '웨이트 & 피트니스', tag: 'indigo', note: '상체 루틴 + 유산소 30분' },
    { id: 'sch-12', day: 'sun', start: '14:00', end: '16:30', title: '사이드 프로젝트 & 독서', tag: 'slate', note: '개인 서재 개발' },
  ],
};

export const DEFAULT_TODO_DATA = {
  sections: [
    {
      id: 'sec-1',
      title: '🚀 Work & Projects',
      color: 'blue',
      items: [
        { id: 'todo-1', text: '바탕화면 생성기 고해상도 렌더링 엔진 완성', completed: true, priority: 'high' },
        { id: 'todo-2', text: '글래스모피즘 및 다크/라이트 테마 프리셋 검증', completed: true, priority: 'high' },
        { id: 'todo-3', text: '16:9 비율 실시간 반응형 프리뷰 최적화', completed: false, priority: 'high' },
        { id: 'todo-4', text: '로컬스토리지 자동 저장 및 복원 안정성 테스트', completed: false, priority: 'medium' },
      ],
    },
    {
      id: 'sec-2',
      title: '🎯 Weekly Goals',
      color: 'purple',
      items: [
        { id: 'todo-5', text: '신규 UI 컴포넌트 5종 라이브러리화', completed: false, priority: 'high' },
        { id: 'todo-6', text: 'TypeScript 타입 안전성 리팩토링 검토', completed: false, priority: 'medium' },
        { id: 'todo-7', text: '기술 아티클 1편 작성 및 배포', completed: true, priority: 'low' },
      ],
    },
    {
      id: 'sec-3',
      title: '⚡ Habit & Health',
      color: 'emerald',
      items: [
        { id: 'todo-8', text: '기상 직후 미온수 500ml 음용', completed: true, priority: 'medium' },
        { id: 'todo-9', text: '하루 8,000보 걷기 및 가벼운 스트레칭', completed: false, priority: 'high' },
        { id: 'todo-10', text: '취침 1시간 전 스마트폰 사용 제한', completed: false, priority: 'medium' },
      ],
    },
    {
      id: 'sec-4',
      title: '📚 Learning & Notes',
      color: 'amber',
      items: [
        { id: 'todo-11', text: '최신 브라우저 Canvas 렌더링 성능 튜토리얼 스터디', completed: false, priority: 'medium' },
        { id: 'todo-12', text: '클린 코드 원칙 복습 및 프로젝트 적용', completed: true, priority: 'low' },
      ],
    },
  ],
};

export const DEFAULT_STYLE_SETTINGS = {
  resolutionWidth: 1920,
  resolutionHeight: 1080,
  bgType: 'gradient', // 'gradient' | 'solid'
  bgColor: '#0b0f19',
  gradientPreset: 'midnight',
  customGradient: {
    from: '#0f172a',
    to: '#1e1b4b',
    angle: 135,
  },
  themeMode: 'dark', // 'dark' | 'light'
  glassBlur: 16,
  glassOpacity: 75, // 0 - 100
  borderWidth: 1, // 0, 1, 2
  borderColor: 'rgba(255, 255, 255, 0.12)',
  fontFamily: 'gothic', // 'gothic', 'serif', 'mono', 'rounded'
  borderRadius: '2xl', // 'none', 'md', 'xl', '2xl', '3xl'
  layoutAlign: 'center', // 'left', 'center', 'right'
  wallpaperTitle: 'WEEKLY FOCUS & SCHEDULE',
  wallpaperSubtitle: 'Stay focused, stay consistent',
  showClock: true,
  showQuote: true,
  quoteText: 'The secret of getting ahead is getting started.',
  // Todo specific
  todoColumns: 2, // 2, 3, 4
  completedStyle: 'strike', // 'strike', 'dim', 'hide'
  showCategoryHeader: true,
  showPriorityBadge: true,
};
