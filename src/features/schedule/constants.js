export const HOUR_HEIGHT = 58; // pixels per hour row in the interactive editor timetable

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
