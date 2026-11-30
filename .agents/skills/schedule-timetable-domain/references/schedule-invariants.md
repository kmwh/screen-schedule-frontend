# Schedule Domain Invariants & Interaction State Machine

## Grouping & Representation Rules

- Events are stored per day in `schedule.items` (`{ id, day, start, end, title, tag, note }`), though `groupConnectedEvents` also accepts legacy `item.days[]`.
- Grouping signature: `` `${title.trim()}__${start}__${end}__${tag}` ``.
- When editing or resizing a connected multi-day group, `originalIds = group.itemIds || [group.id]` are removed and replaced atomically by one item per target day so IDs stay clean and no orphan single-day duplicates remain.

## Time & Snap Boundaries

- Schedule visible range: `0 <= startHour <= 23`, `startHour + 1 <= endHour <= 24`.
- Drag-to-resize and drag-to-create snap to **15-minute** increments.
- Empty-column click snaps start time to **30-minute** increments (`Math.floor(clickHourFloat * 2) * 30`) and defaults to a 60-minute block clamped by the next event on that day.
- Minimum event duration: **15 minutes** (`endM >= startM + 15`).

## Drag vs Click Suppression

- `useScheduleInteractions` tracks `isActualDragRef` (threshold `> 3px`) and `justFinishedDraggingRef` (250ms cooldown after mouseup) so finishing a resize drag does not accidentally trigger `ScheduleModal` via the follow-up `click` event.
- `layoutItemsRef` must always point to the current render's `layoutItems` so `handleColumnMouseDown` detects existing events accurately on the first click.

## Wallpaper Auto-Expanding Range

In `WallpaperScheduleView.jsx`, the displayed timetable range expands automatically to fit events outside `[startHour, endHour]`:
- `effectiveStartHour = Math.min(activeSchedule.startHour ?? 9, minEventHour)`
- `effectiveEndHour = Math.max(activeSchedule.endHour ?? 22, maxEventHour)`
