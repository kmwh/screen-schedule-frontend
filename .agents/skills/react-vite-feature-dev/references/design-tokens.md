# DeskCanvas Studio UI Design Tokens

## Surface Hierarchy (App Shell & Editors)

- **Canvas / Base Surface**: `bg-[#0e0f12]`
- **Sidebar / Secondary Chrome**: `bg-[#101114]`
- **Panels / Cards**: `bg-[#111215]`
- **Card Headers**: `bg-[#141519]`
- **Modal Surfaces**: `bg-[#131418]` (overlay: `bg-black/60 backdrop-blur-xs`)
- **Subtle Glass Layers**: `bg-white/[0.02]`, `bg-white/[0.03]`, hover `hover:bg-white/[0.06]`
- **Borders**: `border-white/[0.06]` (dividers/cards), `border-white/[0.08]` (inputs/buttons/chrome)

## Brand Accent & Semantic Colors

- **Primary Action (Calm Sage)**:
  - Solid CTA: `bg-[#5ea881] hover:bg-[#6ec297] text-zinc-950 font-semibold`
  - Soft Active Pill / Selection: `bg-[#5ea881]/15 border-[#5ea881]/40 text-[#71cf9d]`
  - Input Focus Ring: `focus:border-[#5ea881]/60 focus:ring-1 focus:ring-[#5ea881]/40`
- **Destructive / Error**: `text-rose-400`, soft `bg-rose-500/15 border-rose-500/40`
- **Syncing / Info**: `text-blue-300`, soft `bg-blue-500/15 border-blue-500/30`
- **Warning / Medium Priority**: `text-amber-400`, soft `bg-amber-500/15 border-amber-500/40`

## Typography & Copy Conventions

- Primary UI font: `Pretendard` (set globally on `body` in `src/index.css`).
- Numeric counters, times, resolutions, hex inputs: `font-mono`.
- Default text scale: compact studio sizing (`text-xs` body, `text-[11px]` labels, `text-[10px]` badges).
- Language: Natural, concise Korean UI labels (`일정 추가`, `미리보기 & 꾸미기`, `바탕화면 다운로드`, `동기화 완료`).
