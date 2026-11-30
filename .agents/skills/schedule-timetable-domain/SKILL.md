---
name: schedule-timetable-domain
description: >-
  Guides development and debugging of the weekly multi-schedule editor,
  multi-day connected event grouping, overlap sub-column layout, collision
  validation, and 4-way mouse drag/resize interactions. Use when modifying
  src/features/schedule/ or weekly schedule wallpaper rendering.
---

# Weekly Schedule & Timetable Engine Skill

## Module Ownership (`src/features/schedule/`)

- `constants.js`: `HOUR_HEIGHT`, `DAYS_OF_WEEK`, `DEFAULT_SCHEDULE_DATA`.
- `utils/scheduleLayout.js`: Pure time math, consecutive-day grouping (`groupConnectedEvents`), shared overlap solver, pixel layout (`layoutConnectedEvents`), percentage canvas layout (`layoutConnectedTimelineEvents`), and legacy normalization (`normalizeScheduleData`, `getActiveSchedule`).
- `hooks/useScheduleInteractions.js`: 4-direction drag-resize (`top`, `bottom`, `left`, `right`) and empty-column drag-to-create state machine.
- `components/ScheduleEditor.jsx`: State coordinator for multi-schedule CRUD and modals.
- `components/ScheduleTabsBar.jsx`, `ScheduleToolbar.jsx`, `ScheduleTimetableGrid.jsx`, `ScheduleModal.jsx`, `ScheduleManageModals.jsx`: Focused UI views.

## Mandatory Domain Invariants

Read [Schedule Invariants Reference](./references/schedule-invariants.md) before changing event grouping, collision checks, or persistence shape.

1. **Multi-Schedule Compatibility**: Always pass loaded or mutated `scheduleData` through `normalizeScheduleData()` so legacy `{ startHour, endHour, items }` payloads continue to work without data loss.
2. **Minimum 1 Schedule**: Deleting the last remaining schedule is forbidden; deleting the active schedule must switch `activeScheduleId` to the first remaining schedule.
3. **Connected Event Signature**: Events merge horizontally across consecutive days if and only if `(title, start, end, tag)` match identically and `dayIdx` values are strictly consecutive (`endDayIdx + 1`).
4. **Collision Safety**: Both `ScheduleModal` submission and `useScheduleInteractions` resize/create flows must prevent overlapping events on target days and enforce a minimum 15-minute duration.
5. **Single Layout Algorithm**: Both `layoutConnectedEvents` (editor pixels) and `layoutConnectedTimelineEvents` (wallpaper percentages) share `assignOverlapSubColumns` inside `scheduleLayout.js`. Never fork the clustering algorithm into UI components.

## Verification

1. Add or update unit tests in `tests/scheduleLayout.test.js` for any layout, grouping, or normalization change.
2. Run `npm run verify`.
