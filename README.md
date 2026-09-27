# 📅 DeskCanvas - 나만의 커스텀 바탕화면 생성기

`new_prompt.md`의 모든 요구사항을 완벽하게 반영하여 순수 클라이언트 환경(No-Backend)에서 동작하는 모던 SPA(Single Page Application) 웹 애플리케이션입니다.

---

## ✨ 핵심 기능

1. **1주 스케줄 바탕화면 (Weekly Schedule)**
   - 월요일부터 일요일까지 7일 타임테이블
   - 시간대 범위 조정 (06:00 ~ 24:00)
   - 캘린더 그리드 클릭을 통한 빠른 일정 등록/수정/삭제
   - 8가지 세련된 컬러 라벨 태그 지정

2. **할 일 스케줄 바탕화면 (Todo Dashboard)**
   - 카테고리별 섹션 (Work, Personal, Habits 등 최대 6개) 추가/삭제/편집
   - Enter 키를 통한 초고속 할 일 등록
   - 완료 체크, 우선순위 태그 (High, Medium, Low), 항목 순서 변경(위/아래 이동)
   - 완료 항목 일괄 정리 및 샘플 데이터 원클릭 불러오기

3. **바탕화면 꾸미기 & 실시간 16:9 프리뷰 (Customize & Preview)**
   - **해상도 선택**: 1920x1080 (FHD), 2560x1440 (QHD 2K), 3840x2160 (UHD 4K), 1920x1200 등
   - **배경 테마**: 모던 감각의 그라데이션 프리셋 10종, 단색 컬러 피커, 미니멀 다크/라이트 원클릭 프리셋
   - **글래스모피즘**: 블러(Blur 0~32px), 카드 투명도(10~100%), 테두리 두께 및 색상, 모서리 둥글기
   - **타이포그래피**: 고딕(Pretendard), 명조(Noto Serif KR), 모노스페이스(Fira Code), 소프트(Inter)
   - **레이아웃 정렬**: 중앙, 좌측, 우측 정렬 (바탕화면 좌측 아이콘 배치 유저를 위한 우측 정렬 지원)
   - **할 일 레이아웃**: 2열 그리드, 3열 그리드, 4열 그리드 및 완료 항목 취소선/흐리게/숨기기 옵션
   - **헤더 커스텀**: 메인 타이틀, 서브 문구/명언, 대형 디지털 시계 및 날짜 표시 토글

4. **고해상도 PNG 내보내기 엔진**
   - `html-to-image` 기반 1:1 무손실 고해상도 가상 캔버스 캡처
   - 모니터 실제 해상도(예: 1920x1080) 기준 텍스트 번짐/뭉개짐 없는 선명한 PNG 파일 다운로드
   - 파일명 규격: `wallpaper-schedule-YYYYMMDD.png` / `wallpaper-todo-YYYYMMDD.png`

5. **완전한 무서버 로컬스토리지 자동 저장**
   - 일정, 할 일, 스타일 커스텀 설정이 브라우저 `localStorage`에 실시간 자동 저장
   - 언제든 새로고침하거나 다시 접속해도 이전 상태 완벽 복원
   - 데이터 전체 초기화 모달 지원

---

## 🚀 실행 방법

### 개발 서버 실행
```bash
npm run dev
```
브라우저에서 `http://localhost:3000` 접속

### 프로덕션 빌드 & 미리보기
```bash
npm run build
npm run preview
```

---

## 📁 프로젝트 모듈 구조
```
wallpaper-gen/
├── src/
│   ├── components/
│   │   ├── CanvasPreview.jsx        # 16:9 반응형 실시간 프리뷰
│   │   ├── CanvasWallpaperContent.jsx # 실제 바탕화면 그래픽 렌더러
│   │   ├── ExportCanvas.jsx         # 1:1 고해상도 오프스크린 캡처 타깃
│   │   ├── Header.jsx               # 상단 타이틀, 탭 전환, 다운로드 버튼
│   │   ├── ResetModal.jsx           # 전체 초기화 확인 모달
│   │   ├── ScheduleEditor.jsx       # 1주 타임테이블 입력 및 편집
│   │   ├── ScheduleModal.jsx        # 일정 등록/수정 다이얼로그
│   │   ├── Sidebar.jsx              # 좌측 내비게이션 & Auto-saved 상태
│   │   ├── StyleControls.jsx        # 배경/글래스/폰트 커스텀 패널
│   │   ├── Toast.jsx                # 알림 토스트
│   │   └── TodoEditor.jsx           # 카테고리별 할 일 편집
│   ├── constants/
│   │   └── defaults.js              # 기본 데이터, 해상도, 그라데이션 프리셋
│   ├── utils/
│   │   ├── exportEngine.js          # html-to-image 고해상도 내보내기
│   │   └── storage.js               # localStorage 입출력 엔진
│   ├── App.jsx                      # 메인 진입점 컴포넌트
│   ├── index.css                    # Tailwind CSS & 웹폰트 설정
│   └── main.jsx                     # React Root 마운트
├── dist/                            # 프로덕션 빌드 번들
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── new_prompt.md
```
