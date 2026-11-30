---
name: qa-verification-deploy
description: >-
  Runs DeskCanvas unit tests, repository/agent health checks, production build
  verification, manual browser smoke checks, and Vercel SPA deployment checks.
  Use before finishing changes, when adding tests, or when modifying build,
  routing, or deployment configuration.
---

# QA Verification, Testing & Vercel Deployment Skill

## Deterministic Verification Pipeline

Run the full verification command after any code, style, or agent-config edit:

```bash
npm run verify
```

This executes three deterministic stages in order:
1. `npm test` — Runs all zero-dependency Node unit tests under `tests/*.test.js` covering schedule grouping/layout/normalization, color math, widget bounds scaling, and Drive API error parsing.
2. `npm run check:agents` — Executes [check_repo_health.mjs](./scripts/check_repo_health.mjs) to validate `AGENTS.md` size limits, `CLAUDE.md` SSOT reference, `.agents/skills/*/SKILL.md` frontmatter and relative links, cross-feature import boundaries, and component line-count budgets.
3. `npm run build` — Verifies Vite production bundling into `dist/` with zero unresolved `@/` aliases or syntax errors.

## Adding Unit Tests

- Place tests in `tests/<module>.test.js` using `node:test` and `node:assert/strict`.
- Import pure modules via relative ESM paths (`../src/...`) and keep tested modules free of DOM/Vite-only globals (or guard `typeof window !== 'undefined'`).

## Manual Browser Smoke Checklist (`npm run dev` -> `http://localhost:3000`)

When changing interactive UI or canvas rendering, confirm:
- **Weekly Schedule**: Create/rename/duplicate/delete schedule tab; click & drag empty grid to create event; drag all 4 handles to resize time & multi-day span; verify collision blocking.
- **Todo Dashboard**: Create section (up to 6), Enter-key quick-add, priority tag, toggle complete, reorder up/down, clear completed.
- **Preview & Export**: Switch dark/light presets, resolutions (FHD/4K), drag widget position & corner resize handle, download PNG and verify pixel dimensions match selected resolution.
- **Persistence**: Reload page and verify `localStorage` restores active mode, tab, schedules, todos, and styles.

## Vercel SPA Deployment Checklist

- `vercel.json` rewrites all routes (`/(.*)`) to `/` for SPA support.
- Configure `GOOGLE_CLIENT_ID` (or `VITE_GOOGLE_CLIENT_ID`) in Vercel Project Environment Variables and add the production Vercel origin to Google Cloud Console OAuth Authorized JavaScript Origins.
- Never commit `.env` or `dist/` build secrets.
