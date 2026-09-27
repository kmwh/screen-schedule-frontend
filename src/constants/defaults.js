export const RESOLUTIONS = [
  { label: '1920 × 1080 (FHD 16:9)', width: 1920, height: 1080, aspect: '16:9' },
  { label: '2560 × 1440 (QHD 16:9)', width: 2560, height: 1440, aspect: '16:9' },
  { label: '3840 × 2160 (4K UHD)', width: 3840, height: 2160, aspect: '16:9' },
  { label: '1920 × 1200 (16:10)', width: 1920, height: 1200, aspect: '16:10' },
];

// Eye-friendly background color recommendations (자연 녹색, 웜 어스, 종이 질감 베이지, 저자극 다크)
export const EYE_COMFORT_BG_COLORS = [
  // Dark eye-care colors (자연 녹색 & 저자극 웜 다크)
  { id: 'calm-sage', name: '캄 세이지', hex: '#1b2621', type: 'dark', desc: '자연 숲속의 녹색 (눈 피로 완화)' },
  { id: 'deep-forest', name: '딥 포레스트', hex: '#142019', type: 'dark', desc: '차분하고 깊은 상록수 녹음' },
  { id: 'olive-moss', name: '올리브 모스', hex: '#22251e', type: 'dark', desc: '편안한 어스 톤의 올리브' },
  { id: 'warm-charcoal', name: '웜 차콜', hex: '#1f2024', type: 'dark', desc: '블루라이트 차단 웜 다크' },
  { id: 'soft-slate', name: '소프트 슬레이트', hex: '#1c2128', type: 'dark', desc: '눈이 시리지 않은 먹색 그레이' },
  { id: 'cozy-mocha', name: '코지 모카', hex: '#25201d', type: 'dark', desc: '안정감을 주는 웜 브라운' },
  // Light eye-care colors (저눈부심 페이퍼 & 린넨)
  { id: 'warm-oatmeal', name: '웜 오트밀', hex: '#f4efe6', type: 'light', desc: '눈부심 없는 크림 페이퍼' },
  { id: 'soft-sage-lt', name: '소프트 세이지', hex: '#eff3ed', type: 'light', desc: '은은한 자연 연초록빛' },
  { id: 'antique-paper', name: '앤틱 페이퍼', hex: '#ebe4d5', type: 'light', desc: '양장본 고서지 독서 톤' },
  { id: 'linen-white', name: '린넨 밀크', hex: '#f8f6f0', type: 'light', desc: '순백색 글레어 차단 밀크' },
  { id: 'cloud-mist', name: '클라우드 미스트', hex: '#eaedf2', type: 'light', desc: '차분한 라이트 미스트 그레이' },
  { id: 'earth-sand', name: '어스 샌드', hex: '#e6decb', type: 'light', desc: '부드러운 사막 모래빛 베이지' },
];

// Eye-friendly card color recommendations
export const EYE_COMFORT_CARD_COLORS = [
  // Dark Card Colors
  { id: 'card-sage', name: '딥 세이지', hex: '#16211c', type: 'dark', desc: '눈이 편한 딥 세이지' },
  { id: 'card-charcoal', name: '웜 차콜', hex: '#1e2025', type: 'dark', desc: '저자극 웜 차콜' },
  { id: 'card-slate', name: '소프트 슬레이트', hex: '#1e232c', type: 'dark', desc: '차분한 다크 슬레이트' },
  { id: 'card-olive', name: '올리브 세피아', hex: '#21231c', type: 'dark', desc: '안정적인 카키 어스' },
  { id: 'card-mocha', name: '코지 모카', hex: '#24201d', type: 'dark', desc: '따뜻한 모카 브라운' },
  { id: 'card-glass-dark', name: '다크 글래스', hex: '#14161a', type: 'dark', desc: '투명하고 미니멀한 블랙' },
  // Light Card Colors
  { id: 'card-milk', name: '밀크 크림', hex: '#fdfbf7', type: 'light', desc: '부드러운 크림 아이보리' },
  { id: 'card-warm-paper', name: '웜 페이퍼', hex: '#f6f2ea', type: 'light', desc: '눈부심 없는 종이 질감' },
  { id: 'card-linen', name: '소프트 린넨', hex: '#eee9df', type: 'light', desc: '포근한 패브릭 린넨' },
  { id: 'card-sage-tint', name: '세이지 틴트', hex: '#e9efe8', type: 'light', desc: '맑고 싱그러운 연초록' },
  { id: 'card-mist', name: '소프트 미스트', hex: '#edf0f5', type: 'light', desc: '깨끗하고 은은한 그레이' },
  { id: 'card-pure', name: '화이트 글래스', hex: '#ffffff', type: 'light', desc: '투명감 높은 순백 글래스' },
];

export const GRADIENT_PRESETS = [
  { id: 'calm-sage', name: '세이지 포레스트', css: 'linear-gradient(135deg, #1b2621 0%, #25352e 50%, #17211d 100%)', isDark: true },
  { id: 'warm-charcoal', name: '웜 차콜', css: 'linear-gradient(135deg, #1f2024 0%, #282a30 50%, #1a1b1f 100%)', isDark: true },
  { id: 'soft-slate', name: '소프트 슬레이트', css: 'linear-gradient(135deg, #1c2128 0%, #262c36 50%, #191d24 100%)', isDark: true },
  { id: 'olive-earth', name: '올리브 모스', css: 'linear-gradient(135deg, #22251e 0%, #2d3228 50%, #1d2019 100%)', isDark: true },
  { id: 'cozy-mocha', name: '코지 모카', css: 'linear-gradient(135deg, #24201e 0%, #302b28 50%, #1f1b1a 100%)', isDark: true },
  { id: 'twilight-dusk', name: '트와일라잇 던', css: 'linear-gradient(135deg, #1f1e29 0%, #292837 50%, #1a1923 100%)', isDark: true },
  { id: 'deep-pine', name: '딥 파인', css: 'linear-gradient(135deg, #15221d 0%, #1e3029 50%, #121d18 100%)', isDark: true },
  { id: 'warm-oatmeal', name: '웜 오트밀 (라이트)', css: 'linear-gradient(135deg, #f5f0e6 0%, #ebe4d5 100%)', isDark: false },
  { id: 'soft-sage-light', name: '소프트 세이지 (라이트)', css: 'linear-gradient(135deg, #eff3ed 0%, #e1e8df 100%)', isDark: false },
  { id: 'midnight', name: '미드나잇 네이비', css: 'linear-gradient(135deg, #171b24 0%, #202734 50%, #141720 100%)', isDark: true },
  { id: 'pure-dark', name: '딥 다크 (저자극)', css: 'linear-gradient(180deg, #18191c 0%, #121315 100%)', isDark: true },
  { id: 'cyber-slate', name: '다크 슬레이트', css: 'linear-gradient(135deg, #1c2128 0%, #262c36 50%, #191d24 100%)', isDark: true },
  { id: 'deep-space', name: '인디고 나이트', css: 'linear-gradient(135deg, #181b28 0%, #222638 60%, #151824 100%)', isDark: true },
  { id: 'aurora-borealis', name: '오로라 틴트', css: 'linear-gradient(135deg, #142220 0%, #1d3330 50%, #132223 100%)', isDark: true },
  { id: 'crimson-noir', name: '스모크 와인', css: 'linear-gradient(135deg, #241c20 0%, #30242a 50%, #1c1519 100%)', isDark: true },
  { id: 'emerald-dark', name: '포레스트', css: 'linear-gradient(135deg, #15221d 0%, #1e3029 50%, #121d18 100%)', isDark: true },
  { id: 'minimal-light', name: '모던 실버 (라이트)', css: 'linear-gradient(135deg, #f5f0e6 0%, #ebe4d5 100%)', isDark: false },
  { id: 'soft-sand', name: '웜 화이트 (라이트)', css: 'linear-gradient(135deg, #f5f0e6 0%, #ebe4d5 100%)', isDark: false },
];

export const COLOR_TAGS = [
  { id: 'emerald', name: '캄 세이지', dot: '#5ea881', bg: 'rgba(94, 168, 129, 0.14)', text: '#5ea881' },
  { id: 'teal', name: '민트 틸', dot: '#46a29f', bg: 'rgba(70, 162, 159, 0.14)', text: '#46a29f' },
  { id: 'blue', name: '뮤트 블루', dot: '#5b95cb', bg: 'rgba(91, 149, 203, 0.14)', text: '#5b95cb' },
  { id: 'indigo', name: '딥 인디고', dot: '#6b7cdb', bg: 'rgba(107, 124, 219, 0.14)', text: '#6b7cdb' },
  { id: 'purple', name: '소프트 라벤더', dot: '#9d85cf', bg: 'rgba(157, 133, 207, 0.14)', text: '#9d85cf' },
  { id: 'pink', name: '코지 핑크', dot: '#d8759d', bg: 'rgba(216, 117, 157, 0.14)', text: '#d8759d' },
  { id: 'rose', name: '소프트 로즈', dot: '#d97878', bg: 'rgba(217, 120, 120, 0.14)', text: '#d97878' },
  { id: 'amber', name: '웜 앰버', dot: '#d69b4c', bg: 'rgba(214, 155, 76, 0.14)', text: '#d69b4c' },
  { id: 'olive', name: '올리브 라임', dot: '#8ea851', bg: 'rgba(142, 168, 81, 0.14)', text: '#8ea851' },
  { id: 'slate', name: '어스 슬레이트', dot: '#88929e', bg: 'rgba(136, 146, 158, 0.14)', text: '#88929e' },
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
  activeScheduleId: 'default',
  schedules: [
    {
      id: 'default',
      name: '기본 스케줄',
      startHour: 9,
      endHour: 22,
      items: [
        { id: 'sch-1', day: 'mon', start: '10:00', end: '11:30', title: '주간 스프린트 회의', tag: 'blue', note: '프로젝트 우선순위 체크' },
        { id: 'sch-2', day: 'mon', start: '14:00', end: '16:00', title: '디자인 시스템 리팩토링', tag: 'purple', note: 'UI 컴포넌트 고도화' },
        { id: 'sch-3', day: 'tue', start: '10:30', end: '12:00', title: '클라이언트 싱크 미팅', tag: 'amber', note: '마일스톤 공유' },
        { id: 'sch-4', day: 'tue', start: '15:00', end: '17:30', title: '신규 아키텍처 설계', tag: 'emerald', note: '렌더링 최적화' },
        { id: 'sch-5', day: 'wed', start: '11:00', end: '12:30', title: '코드 리뷰 & PR 검토', tag: 'blue', note: '단위 테스트 확인' },
        { id: 'sch-6', day: 'wed', start: '16:00', end: '18:00', title: '기술 세미나 리서치', tag: 'slate', note: '최신 트렌드 스터디' },
        { id: 'sch-7', day: 'thu', start: '09:30', end: '11:30', title: '코어 엔진 모듈 구현', tag: 'emerald', note: '성능 벤치마크' },
        { id: 'sch-8', day: 'thu', start: '14:00', end: '16:00', title: '사용성 피드백 분석', tag: 'rose', note: '개선점 도출' },
        { id: 'sch-9', day: 'fri', start: '11:00', end: '12:00', title: '팀 주간 회고', tag: 'blue', note: '성과 및 차주 목표' },
        { id: 'sch-10', day: 'fri', start: '16:30', end: '18:00', title: '릴리즈 배포', tag: 'rose', note: '스테이징 테스트 후 배포' },
        { id: 'sch-11', day: 'sat', start: '10:00', end: '12:00', title: '피트니스 & 운동', tag: 'purple', note: '유산소 및 스트레칭' },
        { id: 'sch-12', day: 'sun', start: '14:00', end: '16:30', title: '개인 개발 & 독서', tag: 'slate', note: '사이드 프로젝트' },
      ],
      createdAt: 1727420000000,
      updatedAt: 1727420000000,
    },
  ],
};

export const DEFAULT_TODO_DATA = {
  sections: [
    {
      id: 'sec-1',
      title: 'Work & Projects',
      color: 'blue',
      items: [
        { id: 'todo-1', text: '바탕화면 생성기 고해상도 렌더링 최적화', completed: true, priority: 'high' },
        { id: 'todo-2', text: '미니멀 UI 디자인 시스템 정돈', completed: true, priority: 'high' },
        { id: 'todo-3', text: '16:9 비율 실시간 반응형 프리뷰 검증', completed: false, priority: 'high' },
        { id: 'todo-4', text: '로컬스토리지 자동 저장 안정성 테스트', completed: false, priority: 'medium' },
      ],
    },
    {
      id: 'sec-2',
      title: 'Weekly Goals',
      color: 'purple',
      items: [
        { id: 'todo-5', text: '신규 UI 컴포넌트 5종 라이브러리화', completed: false, priority: 'high' },
        { id: 'todo-6', text: 'TypeScript 리팩토링 검토', completed: false, priority: 'medium' },
        { id: 'todo-7', text: '기술 아티클 1편 작성 및 배포', completed: true, priority: 'low' },
      ],
    },
    {
      id: 'sec-3',
      title: 'Habit & Routine',
      color: 'emerald',
      items: [
        { id: 'todo-8', text: '기상 직후 미온수 500ml 음용', completed: true, priority: 'medium' },
        { id: 'todo-9', text: '하루 8,000보 걷기 및 가벼운 스트레칭', completed: false, priority: 'high' },
        { id: 'todo-10', text: '취침 1시간 전 스마트폰 사용 제한', completed: false, priority: 'medium' },
      ],
    },
    {
      id: 'sec-4',
      title: 'Notes & Study',
      color: 'slate',
      items: [
        { id: 'todo-11', text: '웹 그래픽 Canvas 렌더링 스터디', completed: false, priority: 'medium' },
        { id: 'todo-12', text: '클린 코드 원칙 복습 및 적용', completed: true, priority: 'low' },
      ],
    },
  ],
};

export const WIDGET_LAYOUT_PRESETS = [
  {
    id: 'center',
    label: '기본 중앙',
    desc: '화면 전체 균형',
    width: 92,
    height: 84,
    posX: 50,
    posY: 50,
  },
  {
    id: 'right',
    label: '우측 배치',
    desc: '바탕화면 좌측 아이콘용',
    width: 66,
    height: 86,
    posX: 96,
    posY: 50,
  },
  {
    id: 'left',
    label: '좌측 배치',
    desc: '바탕화면 우측 아이콘용',
    width: 66,
    height: 86,
    posX: 4,
    posY: 50,
  },
  {
    id: 'compact',
    label: '중앙 컴팩트',
    desc: '여백이 넓은 미니멀',
    width: 76,
    height: 74,
    posX: 50,
    posY: 50,
  },
  {
    id: 'bottom',
    label: '하단 와이드',
    desc: '상단 배경 강조',
    width: 92,
    height: 68,
    posX: 50,
    posY: 94,
  },
  {
    id: 'top',
    label: '상단 와이드',
    desc: '하단 작업표시줄 여유',
    width: 92,
    height: 68,
    posX: 50,
    posY: 6,
  },
];

export const DEFAULT_STYLE_SETTINGS = {
  resolutionWidth: 1920,
  resolutionHeight: 1080,
  bgType: 'solid',
  bgColor: '#1b2621',
  gradientPreset: 'calm-sage',
  customGradient: {
    from: '#1b2621',
    to: '#25352e',
    angle: 135,
  },
  themeMode: 'dark',
  // Card Custom Color & Styling
  cardBgColor: '#16211c',
  cardOpacity: 75,
  glassBlur: 16,
  borderWidth: 1,
  borderColor: 'rgba(255, 255, 255, 0.08)',
  fontFamily: 'gothic',
  borderRadius: 'xl',
  layoutAlign: 'center',
  // Custom Widget Size & Positioning
  widgetWidth: 92,
  widgetHeight: 84,
  widgetPosX: 50,
  widgetPosY: 50,
  layoutPreset: 'center',
  // Header texts toggles (각 텍스트별 개별 ON/OFF 가능)
  showHeader: true,
  showTitle: true,
  wallpaperTitle: 'WEEKLY FOCUS',
  showSubtitle: true,
  wallpaperSubtitle: 'Stay focused, stay consistent',
  // Mode-specific options
  scheduleViewType: 'timeline',
  scheduleEventOpacity: 100,
  todoColumns: 2,
  completedStyle: 'strike',
  showCategoryHeader: true,
  showPriorityBadge: true,
};
