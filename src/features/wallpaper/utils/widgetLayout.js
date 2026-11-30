/**
 * Single source of truth for wallpaper widget pixel bounds and scaling.
 * Shared between CanvasPreview (interactive overlay) and CanvasWallpaperContent (renderer & 1:1 export)
 * so preview and exported PNG coordinates can never drift apart.
 */
export function calculateWidgetBounds(styleSettings = {}) {
  const resolutionWidth = styleSettings.resolutionWidth || 1920;
  const resolutionHeight = styleSettings.resolutionHeight || 1080;

  const widgetWidth = Math.min(100, Math.max(40, styleSettings.widgetWidth ?? 92));
  const widgetHeight = Math.min(96, Math.max(40, styleSettings.widgetHeight ?? 84));
  const widgetPosX = Math.min(
    100,
    Math.max(
      0,
      styleSettings.widgetPosX ??
        (styleSettings.layoutAlign === 'left'
          ? 4
          : styleSettings.layoutAlign === 'right'
          ? 96
          : 50)
    )
  );
  const widgetPosY = Math.min(100, Math.max(0, styleSettings.widgetPosY ?? 50));

  const baseScale = resolutionHeight / 1080;
  const marginX = Math.round(32 * baseScale);
  const marginY = Math.round(24 * baseScale);

  const availableW = resolutionWidth - 2 * marginX;
  const availableH = resolutionHeight - 2 * marginY;

  const actualWidth = Math.round(availableW * (widgetWidth / 100));
  const actualHeight = Math.round(availableH * (widgetHeight / 100));

  const actualLeft =
    marginX + Math.round((availableW - actualWidth) * (widgetPosX / 100));
  const actualTop =
    marginY + Math.round((availableH - actualHeight) * (widgetPosY / 100));

  return {
    resolutionWidth,
    resolutionHeight,
    baseScale,
    marginX,
    marginY,
    availableW,
    availableH,
    widgetWidth,
    widgetHeight,
    widgetPosX,
    widgetPosY,
    actualWidth,
    actualHeight,
    actualLeft,
    actualTop,
  };
}
