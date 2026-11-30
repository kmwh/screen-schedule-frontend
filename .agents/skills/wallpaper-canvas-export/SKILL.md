---
name: wallpaper-canvas-export
description: >-
  Guides changes to DeskCanvas wallpaper rendering, themes, glassmorphism,
  typography, resolution scaling, interactive preview drag/resize, and
  html-to-image 1:1 PNG export. Use when modifying StyleControls, CanvasPreview,
  CanvasWallpaperContent, WallpaperScheduleView, WallpaperTodoView, ExportCanvas,
  widgetLayout, or exportEngine.
---

# Wallpaper Canvas & High-Res PNG Export Skill

## Core Architecture Invariant

`CanvasPreview` (live scaled preview) and `ExportCanvas` (offscreen 1:1 pixel capture target) **both** render `CanvasWallpaperContent` and compute widget coordinates through `src/features/wallpaper/utils/widgetLayout.js`.

Never duplicate bounds calculations or put preview-only interactive chrome inside `CanvasWallpaperContent`.

## Procedure for Adding or Changing a Style Option

1. **Define Default & Presets**: Add the setting and safe fallback value to `DEFAULT_STYLE_SETTINGS` (and any preset arrays) in `src/features/wallpaper/constants.js`.
2. **Add UI Control**: Place the control in the appropriate section under `src/features/wallpaper/components/style-controls/`:
   - `ThemeResolutionSection.jsx` — dark/light presets, resolutions
   - `BackgroundStyleSection.jsx` — solid color picker, eye-comfort 12 colors, gradient presets
   - `CardStyleSection.jsx` — card color, opacity, glass blur, font family, border radius
   - `HeaderTextSection.jsx` — title & subtitle toggles/inputs
   - `WidgetLayoutSection.jsx` — layout presets, width/height/posX/posY sliders
   - `ModeOptionsSection.jsx` — weekly view type & event opacity, or todo columns & completed style
3. **Render in Wallpaper Content**: Consume the setting with defensive defaults inside `CanvasWallpaperContent.jsx`, `WallpaperScheduleView.jsx`, or `WallpaperTodoView.jsx`.
4. **Preserve Resolution Scaling**: Scale font sizes, paddings, and border accents proportionally with `baseScale = resolutionHeight / 1080` from `calculateWidgetBounds(styleSettings)`.
5. **Respect `html-to-image` Fidelity**:
   - Check [Style Settings Schema & Export Caveats](./references/style-settings-schema.md) before introducing new CSS properties.
   - Ensure webfont classes remain defined in `src/index.css` and loaded in `index.html`.
   - Keep `ExportCanvas` rendered at exact `resolutionWidth × resolutionHeight` with `transform: 'none'` in `downloadWallpaperAsPng()`.

## Verification

1. Run `npm test` to verify `tests/widgetLayout.test.js` and `tests/colorUtils.test.js`.
2. Run `npm run verify`.
3. In the browser (`npm run dev`), test both FHD (`1920×1080`) and 4K (`3840×2160`) preview + PNG download to confirm zero clipping, font fallback, or overlay leakage.
