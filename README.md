# 📅 DeskCanvas - 나만의 커스텀 바탕화면 생성기

React 18 + Vite 6 + Tailwind CSS 3 기반의 모던 SPA 웹 애플리케이션으로, 주간 타임테이블과 할 일 대시보드를 고해상도 데스크톱 바탕화면 PNG로 생성하고 브라우저 로컬스토리지 및 Google Drive에 동기화할 수 있습니다.

---

## ✨ 핵심 기능

1. **1주 복수 스케줄 바탕화면 (Weekly Multi-Schedule)**
   - 여러 스케줄 탭 생성·복제·이름 변경·삭제 지원
   - 시간대 범위 조정 (`00:00 ~ 24:00`) 및 15분 단위 4방향 마우스 드래그 크기/요일 확장 조절
   - 빈 타임슬롯 클릭/드래그로 빠른 일정 등록, 중복 시간대 충돌 검증
   - 연속된 요일의 동일 일정 자동 가로 연결 및 10가지 컬러 태그 지정

2. **할 일 대시보드 바탕화면 (Todo Dashboard)**
   - 카테고리별 섹션(최대 6개) 생성/이름 편집/삭제
   - `Enter` 키 기반 초고속 할 일 등록, 우선순위 태그 (`High`, `Med`, `Low`), 순서 이동 및 완료 일괄 정리

3. **바탕화면 꾸미기 & 실시간 16:9 인터랙티브 프리뷰**
   - **해상도 선택**: `1920×1080` (FHD), `2560×1440` (QHD), `3840×2160` (4K UHD), `1920×1200` (16:10)
   - **눈 건강 추천 팔레트**: 저자극 다크/라이트 배경 12색, 카드 12색, 그라데이션 프리셋 18종
   - **글래스모피즘 & 타이포그래피**: 카드 불투명도, 블러(`0~32px`), 모서리 둥글기, 고딕/명조/모노/인터 서체
   - **위젯 배치 커스텀**: 6종 프리셋 + 프리뷰 화면에서 직접 드래그 이동 및 모서리 크기 조절

4. **1:1 고해상도 PNG 내보내기 엔진**
   - `html-to-image` 기반 오프스크린 1:1 무손실 캔버스 캡처 (`wallpaper-schedule-YYYYMMDD.png` / `wallpaper-todo-YYYYMMDD.png`)

5. **로컬스토리지 자동 저장 & Google Drive 클라우드 동기화**
   - 모든 편집 상태가 브라우저 `localStorage`에 즉시 저장
   - Google Identity Services(GIS) 로그인 시 Google Drive `deskcanvas/deskcanvas_data.json` 자동 동기화(1.2초 디바운스 + 페이지 종료 시 `keepalive` 백업) 및 수동 저장/불러오기 지원

---

## 🚀 실행 및 검증 방법

### 환경 변수 설정 (Google Drive 동기화 사용 시)
`.env.example`을 참고해 `.env` 파일을 생성합니다.
```bash
GOOGLE_CLIENT_ID=your-google-oauth-client-id.apps.googleusercontent.com
```

### 개발 및 빌드 명령어
```bash
npm run dev          # 개발 서버 실행 (http://localhost:3000)
npm test             # 도메인 순수 로직 단위 테스트 실행
npm run check:agents # AGENTS.md, .agents/skills, 아키텍처 경계 검증
npm run build        # 프로덕션 빌드 (dist/)
npm run verify       # 전체 검증 (test + check:agents + build)
```

---

## 📁 프로젝트 디렉토리 구조 (Feature-First)

AI 코딩 에이전트와 사람 모두가 맥락을 빠르게 파악하고 안전하게 수정할 수 있도록 도메인 단위(Feature-First) 구조와 `@/` 경로 별칭을 적용했습니다.

```text
wallpaper-gen/
├── AGENTS.md                        # AI 에이전트 전역 규칙 (Single Source of Truth)
├── CLAUDE.md                        # Claude Code용 AGENTS.md 참조 스텁
├── .agents/
│   └── skills/                      # 도메인별 온디맨드 AI 에이전트 스킬 (agentskills.io / Antigravity)
│       ├── wallpaper-canvas-export/ # 바탕화면 렌더링, 스타일 설정, PNG 내보내기
│       ├── schedule-timetable-domain/ # 주간 복수 스케줄, 연결 그룹핑, 드래그/리사이즈
│       ├── todo-dashboard-domain/   # 할 일 섹션, 우선순위, 대시보드 렌더링
│       ├── google-drive-sync/       # GIS OAuth, 토큰 자동 갱신, Drive v3 동기화
│       ├── react-vite-feature-dev/  # Feature-First 개발, React/Vite 패턴, 디자인 토큰
│       └── qa-verification-deploy/  # 테스트, 리포지토리 헬스 체크 스크립트, Vercel 배포
├── docs/
│   └── ARCHITECTURE.md              # 데이터 흐름도, localStorage 키 및 데이터 스키마 문서
├── src/
│   ├── app/                         # 앱 셸 (App.jsx, Header, Sidebar, useWorkspaceState)
│   ├── features/
│   │   ├── schedule/                # 주간 스케줄 도메인 (components, hooks, utils, constants, index.js)
│   │   ├── todo/                    # 할 일 도메인 (components, constants, index.js)
│   │   ├── wallpaper/               # 바탕화면 프리뷰·렌더러·스타일 제어·PNG 내보내기
│   │   └── google-sync/             # Google OAuth·Drive v3 서비스, Context, 자동 동기화 훅
│   ├── shared/                      # 공용 상수(colors), 유틸(colorUtils, storage), 공용 UI(Toast 등)
│   ├── index.css                    # Tailwind CSS 및 캔버스 웹폰트 클래스
│   └── main.jsx                     # React Root 마운트
├── tests/                           # Node 내장 테스트 러너 기반 순수 로직 단위 테스트
├── .env.example                     # 환경 변수 템플릿
├── jsconfig.json                    # `@/*` 경로 별칭 설정
├── vercel.json                      # Vercel SPA 라우팅 리라이트
└── vite.config.js                   # Vite 빌드 및 `@` 별칭 설정
```
