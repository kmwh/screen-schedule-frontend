---
name: react-vite-feature-dev
description: >-
  Guides feature scaffolding, React 18 and Vite 6 performance patterns,
  Tailwind CSS 3 dark studio UI styling, and refactoring oversized components
  in DeskCanvas. Use when adding new features, creating UI components,
  optimizing renders/bundles, or restructuring code under src/.
---

# React + Vite Feature Development & Refactoring Skill

## Directory & Import Rules

1. **Feature-First Colocation**: Put domain-specific code in `src/features/<feature>/` (`components/`, `hooks/`, `utils/`, `services/`, `constants.js`, `index.js`). Only move code to `src/shared/` when used by 2+ independent features.
2. **Public Feature Barrels Only**: Export a feature's public API from `src/features/<feature>/index.js`. Other features and `src/app/` must import from `@/features/<feature>` — never deep-import another feature's internal modules.
3. **Component Granularity**: Keep `.jsx` components focused on a single responsibility (target `< 300` lines; split when approaching `400+` lines). Extract stateful mouse/timer/sync logic into custom hooks under `hooks/`.

## React 18 & Vite 6 Performance Patterns

1. **Lazy State Initializers**: Pass a function to `useState(() => loadFromStorage(...))` whenever computing initial state from `localStorage` or normalization helpers so it runs once on mount.
2. **Functional State Updates**: Use `setState((prev) => ...)` inside event listeners, debounced timers, and drag handlers to avoid stale closures.
3. **Avoid Cascading Effects**: Derive display values during render (e.g., `connectedGroups`, `totalItemCount`, `calculateWidgetBounds(styleSettings)`) instead of synchronizing derived state via `useEffect`.
4. **Effect Cleanup**: Always detach `window` listeners (`mousemove`, `mouseup`, `resize`, `beforeunload`, `pagehide`), `ResizeObserver`, and `setTimeout`/`setInterval` handles in `useEffect` cleanup functions.
5. **Bundle Discipline**: Keep pure utilities free of React/DOM imports so they stay tree-shakeable and directly testable with `node --test`.

## Studio UI Consistency

Reference [DeskCanvas Design Tokens](./references/design-tokens.md) before creating new modals, toolbars, inputs, or buttons so visual surfaces, borders, and sage-green accents (`#5ea881` / `#71cf9d`) stay unified across the app.

## Verification

1. Run `npm run check:agents` to confirm zero feature-boundary violations and healthy file sizes.
2. Run `npm run verify` (`npm test && npm run check:agents && npm run build`).
