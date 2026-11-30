---
name: todo-dashboard-domain
description: >-
  Guides changes to the Todo dashboard editor, category sections (max 6),
  quick-add keyboard UX, priority tags, item reordering, and Todo wallpaper
  column rendering. Use when modifying src/features/todo/ or WallpaperTodoView.
---

# Todo Dashboard Domain Skill

## Module Ownership

- `src/features/todo/constants.js`: `MAX_TODO_SECTIONS` (`6`) and `DEFAULT_TODO_DATA`.
- `src/features/todo/components/TodoEditor.jsx`: Section & item state mutations and inline add-section form.
- `src/features/todo/components/TodoToolbar.jsx`: Add section, load sample, clear completed, total counter, and shared `DriveSyncActions`.
- `src/features/todo/components/TodoSectionCard.jsx`: Per-category card with inline title edit, Enter-to-add input, priority selector (`high | medium | low`), completion toggle, up/down reorder, and delete.
- `src/features/wallpaper/components/WallpaperTodoView.jsx`: Renders sections in 2/3/4 columns with `completedStyle` (`strike | dim | hide`), `showCategoryHeader`, and `showPriorityBadge`.

## Domain Rules

1. **Section Limit**: Respect `MAX_TODO_SECTIONS` (6) in both toolbar disabled state and creation handler so wallpaper 2/3/4-column grids stay balanced without clipping.
2. **Color Tag Source**: Section accent dots must use `COLOR_TAGS` / `getTagData()` from `@/shared/constants/colors`.
3. **Keyboard-First Quick Add**: Pressing `Enter` in a section's input box or the new-section form must submit immediately and clear only that section's input buffer (`itemInputs[sectionId]`).
4. **Immutable Updates**: Always return new `sections` and `items` arrays when toggling, reordering, or clearing completed items so `useWorkspaceState` localStorage and Google Drive auto-sync effects trigger reliably.
5. **Dual Mode Consistency**: Any new todo item field (e.g., due date, note, priority level) must remain optional in `todoData` for existing users and be reflected in both `TodoSectionCard.jsx` and `WallpaperTodoView.jsx`.

## Verification

1. Run `npm run verify`.
2. Verify in browser: create/rename/delete section, quick-add with Enter, reorder up/down, toggle completed, switch preview `completedStyle` (`strike`/`dim`/`hide`) and columns (`2`/`3`/`4`).
