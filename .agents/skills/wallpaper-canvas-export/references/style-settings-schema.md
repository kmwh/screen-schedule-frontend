# Style Settings Schema & `html-to-image` Export Caveats

## `styleSettings` Fields (`src/features/wallpaper/constants.js`)

| Field | Type | Default | Used In |
| :--- | :--- | :--- | :--- |
| `resolutionWidth`, `resolutionHeight` | `number` | `1920`, `1080` | `widgetLayout`, `CanvasPreview`, `ExportCanvas`, `Header`, `App` |
| `bgType` | `'solid' \| 'gradient'` | `'solid'` | `BackgroundStyleSection`, `CanvasWallpaperContent` |
| `bgColor` | `string` (hex) | `'#1b2621'` | `BackgroundStyleSection`, `CanvasWallpaperContent` |
| `gradientPreset` | `string` | `'calm-sage'` | `BackgroundStyleSection`, `CanvasWallpaperContent` |
| `customGradient` | `{ from, to, angle }` | `{ '#1b2621', '#25352e', 135 }` | `CanvasWallpaperContent` |
| `themeMode` | `'dark' \| 'light'` | `'dark'` | `ThemeResolutionSection`, `BackgroundStyleSection` |
| `cardBgColor` | `string` (hex) | `'#16211c'` | `CardStyleSection`, `CanvasWallpaperContent` |
| `cardOpacity` / `glassOpacity` | `number` (10–100) | `75` | `CardStyleSection`, `CanvasWallpaperContent` (keep both synced for legacy compatibility) |
| `glassBlur` | `number` (0–32) | `16` | `CardStyleSection`, `CanvasWallpaperContent` |
| `borderWidth`, `borderColor` | `number`, `string` | `1`, `'rgba(255,255,255,0.08)'` | `CanvasWallpaperContent` |
| `fontFamily` | `'gothic' \| 'serif' \| 'mono' \| 'rounded'` | `'gothic'` | `CardStyleSection`, `CanvasWallpaperContent`, `src/index.css` |
| `borderRadius` | `'none' \| 'md' \| 'xl' \| '3xl'` | `'xl'` | `CardStyleSection`, `CanvasWallpaperContent` |
| `widgetWidth`, `widgetHeight` | `number` (40–100, 40–96) | `92`, `84` | `widgetLayout`, `WidgetLayoutSection`, `CanvasPreview` |
| `widgetPosX`, `widgetPosY` | `number` (0–100) | `50`, `50` | `widgetLayout`, `WidgetLayoutSection`, `CanvasPreview` |
| `layoutPreset`, `layoutAlign` | `string` | `'center'`, `'center'` | `widgetLayout`, `WidgetLayoutSection` |
| `showHeader`, `showTitle`, `showSubtitle` | `boolean` | `true` | `HeaderTextSection`, `CanvasWallpaperContent` |
| `wallpaperTitle`, `wallpaperSubtitle` | `string` | `'WEEKLY FOCUS'`, `'Stay focused, stay consistent'` | `HeaderTextSection`, `CanvasWallpaperContent` (also reads legacy `quoteText`/`showQuote`) |
| `scheduleViewType` | `'timeline' \| 'card'` | `'timeline'` | `ModeOptionsSection`, `WallpaperScheduleView` |
| `scheduleEventOpacity` | `number` (10–100) | `100` | `ModeOptionsSection`, `WallpaperScheduleView` |
| `todoColumns` | `2 \| 3 \| 4` | `2` | `ModeOptionsSection`, `WallpaperTodoView` |
| `completedStyle` | `'strike' \| 'dim' \| 'hide'` | `'strike'` | `ModeOptionsSection`, `WallpaperTodoView` |
| `showCategoryHeader`, `showPriorityBadge` | `boolean` | `true` | `WallpaperTodoView` |

## `html-to-image` Rendering Caveats

1. **Pixel Ratio & Scale**: `downloadWallpaperAsPng()` captures with `pixelRatio: 1` and `style: { transform: 'none', transformOrigin: 'top left' }` against `ExportCanvas` so output dimensions match `resolutionWidth × resolutionHeight` 1:1.
2. **Webfonts & CORS**: External stylesheets in `index.html` must include `crossorigin` so `html-to-image` can inline font rules without throwing `SecurityError`.
3. **Avoid Scrollbar Artifacts**: Use `overflow-hidden` on root wallpaper containers and avoid interactive hover-only controls inside `CanvasWallpaperContent`.
4. **Backdrop Filter**: Keep both `backdropFilter` and `WebkitBackdropFilter` inline on the main glass container.
