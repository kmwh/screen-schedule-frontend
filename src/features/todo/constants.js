export const MAX_TODO_SECTIONS = 6;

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
