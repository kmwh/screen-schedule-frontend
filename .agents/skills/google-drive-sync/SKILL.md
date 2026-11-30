---
name: google-drive-sync
description: >-
  Guides work on Google Identity Services (GIS) client-side OAuth, token
  refresh heartbeats, Google Drive REST API v3 backup/restore, debounced
  auto-sync, and unload safety. Use when modifying src/features/google-sync/,
  index.html GIS script loading, or .env Google Client ID configuration.
---

# Google OAuth & Drive v3 Sync Skill

## Module Ownership (`src/features/google-sync/`)

- `services/googleAuth.js`: GIS `initTokenClient`, scope enforcement (`userinfo.profile`, `userinfo.email`, `drive.file`), `localStorage` auth session helpers, expiry checks.
- `services/googleDrive.js`: Drive v3 `deskcanvas` folder lookup/creation, `deskcanvas_data.json` create/patch/read, `keepalive` unload safety, and `parseDriveApiError()`.
- `context/GoogleAuthContext.jsx`: Session state, 30s background token refresh heartbeat (renews within 5m of expiry), deduplicated `refreshingPromiseRef`, and automatic single-retry on HTTP `401`.
- `hooks/useDriveAutoSync.js`: Initial Drive hydration on login, 1200ms debounced background auto-save, `beforeunload`/`pagehide` flush, and manual save/load handlers.
- `components/GoogleAuthModal.jsx` & `components/DriveSyncActions.jsx`: Login dialog and shared toolbar sync status controls.

## Safety & Protocol Rules

Consult [Drive Sync Protocol Reference](./references/drive-sync-protocol.md) for exact endpoints, headers, and localStorage keys.

1. **Feature Isolation**: `google-sync` must remain domain-agnostic. Pass workspace hydration/notification callbacks (`onHydrate`, `onNotify`) from `src/app/App.jsx` rather than importing `schedule` or `todo` internals inside `google-sync`.
2. **Minimum Necessary Scopes**: Always request `https://www.googleapis.com/auth/drive.file` (app-created files only) — never broaden to full `drive` scope without explicit user requirement.
3. **Resilient Folder Fallback**: If creating or finding the `deskcanvas` folder fails, `getOrCreateDeskCanvasFolder()` gracefully returns `null` so backup falls back to Drive root instead of losing user data.
4. **Unload Safety**: Emergency flushes during `beforeunload`/`pagehide` pass `isEmergencyUnload = true`, setting `fetch(..., { keepalive: true })` and suppressing modal popups or noisy errors.
5. **Env & Secrets Hygiene**: `vite.config.js` exposes `VITE_` and `GOOGLE_` prefixes (`GOOGLE_CLIENT_ID`). Document variables in `.env.example`; never commit `.env` or tokens.

## Verification

1. Update `tests/googleDrive.test.js` when changing `parseDriveApiError()` or pure payload helpers.
2. Run `npm run verify`.
3. When testing live OAuth locally, ensure `http://localhost:3000` is listed under Authorized JavaScript Origins in Google Cloud Console.
