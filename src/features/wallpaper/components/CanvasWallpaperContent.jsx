import React from 'react';
import { DeskCanvasLogo } from '@/shared/components/DeskCanvasLogo';
import { isDarkColor, hexToRgba, isValidHex } from '@/shared/utils/colorUtils';
import { GRADIENT_PRESETS } from '../constants';
import { calculateWidgetBounds } from '../utils/widgetLayout';
import { WallpaperScheduleView } from './WallpaperScheduleView';
import { WallpaperTodoView } from './WallpaperTodoView';

const FONT_FAMILY_CLASS = {
  serif: 'font-canvas-serif',
  mono: 'font-canvas-mono',
  rounded: 'font-canvas-rounded',
  gothic: 'font-canvas-gothic',
};

const BORDER_RADIUS_CLASS = {
  none: 'rounded-none',
  md: 'rounded-lg',
  xl: 'rounded-xl',
  '3xl': 'rounded-3xl',
};

export const CanvasWallpaperContent = ({
  mode,
  scheduleData,
  todoData,
  styleSettings,
}) => {
  const {
    bgType,
    bgColor = '#1b2621',
    gradientPreset = 'calm-sage',
    customGradient,
    cardBgColor = '#16211c',
    cardOpacity,
    glassBlur = 16,
    glassOpacity = 75,
    borderWidth = 1,
    borderColor,
    fontFamily = 'gothic',
    borderRadius = 'xl',
    showHeader = true,
    showTitle = true,
    wallpaperTitle = 'WEEKLY FOCUS',
    showSubtitle = true,
    wallpaperSubtitle,
    quoteText,
    scheduleViewType = 'timeline',
    scheduleEventOpacity = 100,
    todoColumns = 2,
    completedStyle = 'strike',
    showCategoryHeader = true,
    showPriorityBadge = true,
  } = styleSettings;

  const {
    resolutionWidth,
    resolutionHeight,
    baseScale,
    actualLeft,
    actualTop,
    actualWidth,
    actualHeight,
  } = calculateWidgetBounds(styleSettings);

  const safeBgColor = isValidHex(bgColor) ? bgColor : '#1b2621';
  const currentPreset = GRADIENT_PRESETS.find((p) => p.id === gradientPreset);
  const isBgDark =
    bgType === 'solid'
      ? isDarkColor(safeBgColor)
      : currentPreset
      ? currentPreset.isDark
      : isDarkColor(customGradient?.from || '#1b2621');

  const backgroundStyle =
    bgType === 'solid'
      ? { backgroundColor: safeBgColor }
      : gradientPreset === 'custom'
      ? {
          background: `linear-gradient(${customGradient?.angle || 135}deg, ${customGradient?.from || '#1b2621'} 0%, ${customGradient?.to || '#25352e'} 100%)`,
        }
      : {
          background:
            currentPreset?.css ||
            'linear-gradient(135deg, #1b2621 0%, #25352e 50%, #17211d 100%)',
        };

  const effectiveCardBg = isValidHex(cardBgColor)
    ? cardBgColor
    : isBgDark
    ? '#16211c'
    : '#fdfbf7';
  const isCardDark = isDarkColor(effectiveCardBg);
  const effectiveCardOpacity = cardOpacity ?? glassOpacity ?? (isCardDark ? 75 : 85);

  const glassStyle = {
    backgroundColor: hexToRgba(effectiveCardBg, effectiveCardOpacity),
    backdropFilter: glassBlur > 0 ? `blur(${glassBlur}px)` : 'none',
    WebkitBackdropFilter: glassBlur > 0 ? `blur(${glassBlur}px)` : 'none',
    borderWidth: `${borderWidth}px`,
    borderColor:
      borderColor ||
      (isCardDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(60, 50, 40, 0.08)'),
    boxShadow: isCardDark
      ? '0 24px 48px -12px rgba(0, 0, 0, 0.45)'
      : '0 20px 40px -12px rgba(60, 50, 40, 0.08), 0 2px 8px rgba(60, 50, 40, 0.04)',
  };

  const subtitle = wallpaperSubtitle ?? quoteText ?? 'Stay focused, stay consistent';
  const isTitleActive = showTitle ?? true;
  const isSubtitleActive = showSubtitle ?? styleSettings.showQuote ?? true;
  const shouldRenderHeader =
    showHeader &&
    ((isTitleActive && Boolean(wallpaperTitle?.trim())) ||
      (isSubtitleActive && Boolean(subtitle?.trim())));

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none box-border ${
        FONT_FAMILY_CLASS[fontFamily] || FONT_FAMILY_CLASS.gothic
      }`}
      style={{
        ...backgroundStyle,
        width: `${resolutionWidth}px`,
        height: `${resolutionHeight}px`,
      }}
    >
      {/* Positioned & Sized Custom Widget Box */}
      <div
        className="absolute flex flex-col justify-between"
        style={{
          left: `${actualLeft}px`,
          top: `${actualTop}px`,
          width: `${actualWidth}px`,
          height: `${actualHeight}px`,
        }}
      >
        {shouldRenderHeader && (
          <header className="pb-2.5 flex flex-col flex-shrink-0">
            <div className="flex items-end justify-between w-full px-1">
              <div>
                {isTitleActive && wallpaperTitle?.trim() && (
                  <h1
                    className={`font-bold tracking-tight flex items-center gap-2.5 ${
                      isBgDark ? 'text-[#edf0f5]' : 'text-[#282b33]'
                    }`}
                    style={{ fontSize: `${Math.round(24 * baseScale)}px` }}
                  >
                    <span
                      className={`inline-block rounded-full flex-shrink-0 ${
                        isBgDark ? 'bg-[#62a483]' : 'bg-[#5e8072]'
                      }`}
                      style={{
                        width: `${Math.round(5 * baseScale)}px`,
                        height: `${Math.round(22 * baseScale)}px`,
                      }}
                    />
                    {wallpaperTitle}
                  </h1>
                )}
                {isSubtitleActive && subtitle?.trim() && (
                  <p
                    className={`mt-0.5 tracking-wide font-normal ${
                      isBgDark ? 'text-[#9ca1b0]' : 'text-[#6e7382]'
                    }`}
                    style={{ fontSize: `${Math.round(12 * baseScale)}px` }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
          </header>
        )}

        <main
          className={`flex-1 min-h-0 w-full flex flex-col ${
            BORDER_RADIUS_CLASS[borderRadius] || BORDER_RADIUS_CLASS.xl
          } transition-all overflow-hidden`}
          style={glassStyle}
        >
          {mode === 'weekly' ? (
            <WallpaperScheduleView
              scheduleData={scheduleData}
              scheduleViewType={scheduleViewType}
              scheduleEventOpacity={scheduleEventOpacity}
              cardBgColor={effectiveCardBg}
              isCardDark={isCardDark}
              baseScale={baseScale}
            />
          ) : (
            <WallpaperTodoView
              todoData={todoData}
              todoColumns={todoColumns}
              completedStyle={completedStyle}
              showCategoryHeader={showCategoryHeader}
              showPriorityBadge={showPriorityBadge}
              isCardDark={isCardDark}
              baseScale={baseScale}
            />
          )}
        </main>
      </div>

      {/* Subtle Bottom Watermark */}
      <footer
        className={`absolute bottom-1 right-6 left-6 h-5 flex items-center justify-between font-mono text-[9px] tracking-wider pointer-events-none ${
          isBgDark ? 'text-white/20' : 'text-black/25'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <DeskCanvasLogo
            variant="mono"
            className="flex-shrink-0"
            style={{
              width: `${Math.round(11 * baseScale)}px`,
              height: `${Math.round(11 * baseScale)}px`,
            }}
          />
          <span>DESKCANVAS</span>
        </span>
        <span>
          {resolutionWidth} × {resolutionHeight}
        </span>
      </footer>
    </div>
  );
};
