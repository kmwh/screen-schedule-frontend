# DeskCanvas Architecture & Data Contracts

This document provides detailed schemas, persistence keys, and module boundaries referenced on demand by AI agents and contributors.

## System Data Flow

```mermaid
flowchart LR
  User["User Interaction"] --> Editors["ScheduleEditor / TodoEditor / StyleControls"]
  Editors --> State["useWorkspaceState (src/app/hooks)"]
  State --> Local["localStorage (Immediate Sync)"]
  State --> Drive["useDriveAutoSync (1200ms Debounce + Unload Flush)"]
  Drive --> GAPI["Google Drive REST API v3 (deskcanvas/deskcanvas_data.json)"]
  State --> Preview["CanvasPreview (Scaled 16:9 + Drag/Resize Overlay)"]
  State --> Offscreen["ExportCanvas (Hidden 1:1 Pixel Target)"]
  Preview --> Renderer["CanvasWallpaperContent"]
  Offscreen --> Renderer
  Offscreen --> PNG["exportEngine (html-to-image -> PNG Download)"]
```

## Feature Boundaries

| Layer | Directory | Public Entrypoint | Allowed Imports |
| :--- | :--- | :--- | :--- |
| App Shell | `src/app/` | `src/app/App.jsx` | `@/shared/*`, `@/features/<name>` |
| Schedule | `src/features/schedule/` | `@/features/schedule` | `@/shared/*`, `@/features/google-sync` |
| Todo | `src/features/todo/` | `@/features/todo` | `@/shared/*`, `@/features/google-sync` |
| Wallpaper | `src/features/wallpaper/` | `@/features/wallpaper` | `@/shared/*`, `@/features/schedule` |
| Google Sync | `src/features/google-sync/` | `@/features/google-sync` | `@/shared/*` only (domain-agnostic) |
| Shared | `src/shared/` | direct file imports under `@/shared/` | External packages only |

## Persistence Contracts (`localStorage`)

All keys below are user-facing persisted state and **must remain backward-compatible**:

| Key | Owner | Purpose |
| :--- | :--- | :--- |
| `schedule_data` | `useWorkspaceState` | Multi-schedule object `{ activeScheduleId, schedules[] }` (normalized from legacy `{ startHour, endHour, items }`) |
| `todo_data` | `useWorkspaceState` | `{ sections: [{ id, title, color, items[] }] }` |
| `style_settings` | `useWorkspaceState` | Merged with `DEFAULT_STYLE_SETTINGS` on load |
| `active_nav_mode` | `useWorkspaceState` | `'weekly' \| 'todo'` |
| `active_tab_mode` | `useWorkspaceState` | `'edit' \| 'preview'` |
| `deskcanvas_google_client_id` | `googleAuth.js` | Cached Google OAuth Client ID |
| `deskcanvas_google_token` | `googleAuth.js` | Active OAuth access token |
| `deskcanvas_google_user` | `googleAuth.js` | `{ id, name, email, picture, isDemo }` |
| `deskcanvas_google_token_expires` | `googleAuth.js` | Epoch ms expiration timestamp |
| `deskcanvas_last_drive_sync` | `GoogleAuthContext.jsx` | Formatted Korean time string of last Drive sync |

## Core Data Schemas

### `scheduleData`
```json
{
  "activeScheduleId": "default",
  "schedules": [
    {
      "id": "default",
      "name": "기본 스케줄",
      "startHour": 9,
      "endHour": 22,
      "items": [
        {
          "id": "sch-1",
          "day": "mon",
          "start": "10:00",
          "end": "11:30",
          "title": "주간 스프린트 회의",
          "tag": "blue",
          "note": "프로젝트 우선순위 체크"
        }
      ],
      "createdAt": 1727420000000,
      "updatedAt": 1727420000000
    }
  ]
}
```

### `todoData`
```json
{
  "sections": [
    {
      "id": "sec-1",
      "title": "Work & Projects",
      "color": "blue",
      "items": [
        {
          "id": "todo-1",
          "text": "바탕화면 생성기 고해상도 렌더링 최적화",
          "completed": true,
          "priority": "high"
        }
      ]
    }
  ]
}
```

### Google Drive Backup (`deskcanvas/deskcanvas_data.json`)
```json
{
  "version": "1.0",
  "appName": "DeskCanvas",
  "savedAt": "2026-11-30T04:00:00.000Z",
  "scheduleData": {},
  "todoData": {},
  "styleSettings": {}
}
```
