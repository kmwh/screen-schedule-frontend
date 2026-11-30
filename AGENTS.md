# DeskCanvas (`wallpaper-gen`) — AI Agent Instructions

Client-side React 18 + Vite 6 + Tailwind CSS 3 SPA for creating high-resolution desktop schedule & todo wallpapers, with live 16:9 interactive preview, `html-to-image` 1:1 PNG export, `localStorage` auto-save, and optional Google Drive REST API v3 sync.

## Essential Commands

```bash
npm run dev          # Start Vite dev server at http://localhost:3000
npm test             # Run Node built-in unit tests (tests/*.test.js)
npm run check:agents # Validate AGENTS.md, .agents/skills/*, and feature boundaries
npm run build        # Production bundle build to dist/
npm run verify       # Full verification loop: test + check:agents + build
```

## Directory Architecture (Feature-First)

```text
src/
├── app/                      # Thin app shell (App.jsx, Header, Sidebar, useWorkspaceState)
├── features/
│   ├── schedule/             # Weekly multi-schedule editor, 4-way drag/resize, layout engine
│   ├── todo/                 # Category sections (max 6), quick-add, priority & ordering
│   ├── wallpaper/            # StyleControls, CanvasPreview, CanvasWallpaperContent, ExportCanvas
│   └── google-sync/          # Google Identity Services OAuth, Drive v3 sync, DriveSyncActions
├── shared/                   # Cross-feature primitives (colors, colorUtils, storage, Toast, ResetModal)
├── index.css                 # Tailwind directives + canvas webfont classes
└── main.jsx                  # React entry point (wraps App with GoogleAuthProvider)
tests/                        # Zero-dependency Node unit tests for pure domain utilities
docs/ARCHITECTURE.md          # Data schemas, persistence keys, and Mermaid data-flow diagram
.agents/skills/               # On-demand procedural skills (agentskills.io & Antigravity compatible)
```

## Architectural Guardrails

1. **Feature Isolation**: Never import another feature's internal files (`@/features/<other>/...`). Cross-feature imports must go through the feature's public barrel (`@/features/<name>`).
2. **Path Aliases**: Use `@/` (mapped to `src/` in `vite.config.js` and `jsconfig.json`) for cross-directory imports; use relative paths only within the same feature.
3. **Colocation & Granularity**: Place feature-specific hooks, constants, utils, and sub-components inside `src/features/<name>/`. Keep React components focused and split files approaching ~400 lines.
4. **Preview/Export Single Source of Truth**: Both live preview (`CanvasPreview`) and 1:1 offscreen PNG capture (`ExportCanvas`) render `CanvasWallpaperContent` and compute bounds via `calculateWidgetBounds()`. Never duplicate layout math or let preview-only overlays leak into `isExport={true}`.
5. **Backward-Compatible Persistence**: Never rename existing `localStorage` keys (`schedule_data`, `todo_data`, `style_settings`, `active_nav_mode`, `active_tab_mode`, `deskcanvas_*`) or Google Drive file paths (`deskcanvas/deskcanvas_data.json`). Always normalize loaded schedule payloads with `normalizeScheduleData()` and merge loaded styles with `DEFAULT_STYLE_SETTINGS`.
6. **Secrets & Environment**: Google OAuth client ID is configured via `.env` (`GOOGLE_CLIENT_ID` or `VITE_GOOGLE_CLIENT_ID`; see `.env.example`). Never commit `.env`, access tokens, or credentials.
7. **UI Consistency**: Maintain the dark studio UI aesthetic (`#0e0f12`, `#101114`, `#111215`, accent `#5ea881` / `#71cf9d`) and natural Korean UI copy.

## Available Skills (`.agents/skills/`)

Activate the relevant skill before making domain-specific changes:

- `wallpaper-canvas-export`: Wallpaper themes, glassmorphism, resolution scaling, interactive preview drag/resize, and `html-to-image` PNG export.
- `schedule-timetable-domain`: Multi-schedule tabs, event CRUD, collision checks, connected multi-day grouping, overlap layout, and 4-way resize.
- `todo-dashboard-domain`: Todo sections (max 6), quick-add, priority tags, item ordering, and wallpaper todo column layouts.
- `google-drive-sync`: GIS OAuth token lifecycle, 401 silent refresh retry, Drive v3 CRUD, debounced auto-sync, and unload flush.
- `react-vite-feature-dev`: React + Vite performance patterns, feature scaffolding, Tailwind studio design tokens, and component refactoring.
- `qa-verification-deploy`: Unit testing, repo health checks, browser smoke testing, and Vercel SPA deployment (`vercel.json`).

## Verification Loop

Before finishing any code or configuration change:
1. Run `npm run verify` (`npm test && npm run check:agents && npm run build`) and ensure exit code `0`.
2. If you changed pure layout, color, or Drive error logic, add or update unit tests in `tests/`.
3. Review `git status` and `git diff` to verify no accidental changes or secret leaks.
