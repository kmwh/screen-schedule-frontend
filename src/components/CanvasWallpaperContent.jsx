import React from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS } from '../constants/defaults';
import { Check, Clock, Calendar } from 'lucide-react';

export const CanvasWallpaperContent = ({
  mode,
  scheduleData,
  todoData,
  styleSettings,
  isExport = false,
}) => {
  const {
    bgType,
    bgColor,
    gradientPreset,
    customGradient,
    glassBlur,
    glassOpacity,
    borderWidth,
    borderColor,
    fontFamily,
    borderRadius,
    layoutAlign,
    wallpaperTitle,
    showClock,
    showQuote,
    quoteText,
    todoColumns,
    completedStyle,
    showCategoryHeader,
    showPriorityBadge,
    resolutionWidth = 1920,
    resolutionHeight = 1080,
  } = styleSettings;

  // Background style computation
  const getBackgroundStyle = () => {
    if (bgType === 'solid') {
      return { backgroundColor: bgColor };
    }
    if (gradientPreset === 'custom') {
      return {
        background: `linear-gradient(${customGradient.angle}deg, ${customGradient.from} 0%, ${customGradient.to} 100%)`,
      };
    }
    // Preset
    const presets = {
      midnight: 'linear-gradient(135deg, #090d16 0%, #111827 50%, #030712 100%)',
      'deep-space': 'linear-gradient(135deg, #0b0f19 0%, #1e1b4b 60%, #0f172a 100%)',
      'aurora-borealis': 'linear-gradient(135deg, #061e24 0%, #0d2838 50%, #151a3a 100%)',
      'cyber-slate': 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      'neon-twilight': 'linear-gradient(135deg, #180d2b 0%, #2e1065 50%, #172554 100%)',
      'crimson-noir': 'linear-gradient(135deg, #1f0b12 0%, #2f101d 50%, #0c0a09 100%)',
      'emerald-dark': 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #041f1a 100%)',
      'pure-dark': 'linear-gradient(180deg, #0a0a0c 0%, #000000 100%)',
      'minimal-light': 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      'soft-sand': 'linear-gradient(135deg, #fdfbf7 0%, #f3eee3 100%)',
    };
    return { background: presets[gradientPreset] || presets.midnight };
  };

  // Font family class
  const getFontFamilyClass = () => {
    switch (fontFamily) {
      case 'serif':
        return 'font-canvas-serif';
      case 'mono':
        return 'font-canvas-mono';
      case 'rounded':
        return 'font-canvas-rounded';
      case 'gothic':
      default:
        return 'font-canvas-gothic';
    }
  };

  // Border radius style
  const getBorderRadiusStyle = () => {
    switch (borderRadius) {
      case 'none':
        return 'rounded-none';
      case 'md':
        return 'rounded-lg';
      case 'xl':
        return 'rounded-xl';
      case '3xl':
        return 'rounded-3xl';
      case '2xl':
      default:
        return 'rounded-2xl';
    }
  };

  // Container alignment: left, center, right
  const getAlignmentClass = () => {
    switch (layoutAlign) {
      case 'left':
        return 'items-start justify-start pl-20 pr-12';
      case 'right':
        return 'items-end justify-start pr-20 pl-12';
      case 'center':
      default:
        return 'items-center justify-center px-16';
    }
  };

  const getContainerWidth = () => {
    switch (layoutAlign) {
      case 'left':
      case 'right':
        return 'w-[84%]';
      case 'center':
      default:
        return 'w-[92%]';
    }
  };

  // Color tag lookup
  const getTagData = (tagId) => {
    return COLOR_TAGS.find((t) => t.id === tagId) || COLOR_TAGS[0];
  };

  // Today's date info for header
  const now = new Date();
  const dateString = now.toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });
  const timeString = now.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  // Calculate resolution-aware vertical scale proportion
  // 1080p is baseline (scale = 1), 1440p (1.33), 2160p (2.0)
  const baseScale = resolutionHeight / 1080;

  // Glass card style
  const glassStyle = {
    backgroundColor: `rgba(18, 20, 29, ${glassOpacity / 100})`,
    backdropFilter: `blur(${glassBlur}px)`,
    WebkitBackdropFilter: `blur(${glassBlur}px)`,
    borderWidth: `${borderWidth}px`,
    borderColor: borderColor,
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
  };

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden select-none box-border ${getFontFamilyClass()}`}
      style={{
        ...getBackgroundStyle(),
        width: `${resolutionWidth}px`,
        height: `${resolutionHeight}px`,
      }}
    >
      {/* Decorative ambient subtle glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Wallpaper Header (Clock & Title) */}
      <header
        className={`pt-8 pb-3 z-10 flex flex-col flex-shrink-0 ${getAlignmentClass()}`}
        style={{ paddingTop: `${Math.round(28 * baseScale)}px` }}
      >
        <div className={`flex items-end justify-between ${getContainerWidth()}`}>
          <div>
            {wallpaperTitle && (
              <h1
                className="font-bold tracking-tight text-white/95 flex items-center gap-3"
                style={{ fontSize: `${Math.round(26 * baseScale)}px` }}
              >
                <span
                  className="inline-block rounded-full bg-gradient-to-b from-blue-500 to-indigo-600 flex-shrink-0"
                  style={{
                    width: `${Math.round(8 * baseScale)}px`,
                    height: `${Math.round(28 * baseScale)}px`,
                  }}
                />
                {wallpaperTitle}
              </h1>
            )}
            {showQuote && quoteText && (
              <p
                className="text-zinc-400 mt-1 font-light tracking-wide italic"
                style={{ fontSize: `${Math.round(13 * baseScale)}px` }}
              >
                "{quoteText}"
              </p>
            )}
          </div>

          {showClock && (
            <div className="text-right">
              <div
                className="font-extrabold tracking-wider text-white font-mono drop-shadow-sm"
                style={{ fontSize: `${Math.round(28 * baseScale)}px` }}
              >
                {timeString}
              </div>
              <div
                className="text-zinc-400 font-medium"
                style={{ fontSize: `${Math.round(13 * baseScale)}px` }}
              >
                {dateString}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Wallpaper Content: Weekly or Todo */}
      <main className={`flex-1 min-h-0 flex flex-col justify-center pb-8 z-10 ${getAlignmentClass()}`}>
        <div
          className={`${getContainerWidth()} h-full flex flex-col ${getBorderRadiusStyle()} transition-all overflow-hidden`}
          style={glassStyle}
        >
          {mode === 'weekly' ? (
            /* ================= 1주 스케줄 렌더링 ================= */
            <div className="flex-1 min-h-0 flex flex-col p-5 overflow-hidden">
              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-3 pb-3 border-b border-white/10 text-center font-medium flex-shrink-0">
                {DAYS_OF_WEEK.map((day) => {
                  const isWeekend = day.key === 'sat' || day.key === 'sun';
                  return (
                    <div
                      key={day.key}
                      className={`py-2 px-2 rounded-lg transition-colors ${
                        isWeekend
                          ? 'bg-rose-500/10 text-rose-300'
                          : 'bg-white/5 text-zinc-200'
                      }`}
                    >
                      <div
                        className="uppercase tracking-wider font-semibold opacity-70"
                        style={{ fontSize: `${Math.max(11, Math.round(11 * baseScale))}px` }}
                      >
                        {day.en}
                      </div>
                      <div
                        className="font-bold mt-0.5"
                        style={{ fontSize: `${Math.max(13, Math.round(14 * baseScale))}px` }}
                      >
                        {day.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Day Columns */}
              <div className="flex-1 min-h-0 grid grid-cols-7 gap-3 pt-3 overflow-hidden">
                {DAYS_OF_WEEK.map((day) => {
                  const dayEvents = (scheduleData.items || []).filter(
                    (item) => item.day === day.key
                  );
                  return (
                    <div
                      key={day.key}
                      className="flex flex-col gap-2 overflow-y-auto rounded-xl bg-white/[0.02] p-2 border border-white/5"
                    >
                      {dayEvents.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center text-xs text-zinc-500/40 italic">
                          일정 없음
                        </div>
                      ) : (
                        dayEvents.map((event) => {
                          const tag = getTagData(event.tag);
                          return (
                            <div
                              key={event.id}
                              className="rounded-lg p-2.5 transition-all relative overflow-hidden flex-shrink-0"
                              style={{
                                backgroundColor: `rgba(255, 255, 255, 0.05)`,
                                borderLeft: `3.5px solid ${tag.dot}`,
                              }}
                            >
                              <div
                                className="flex items-center justify-between gap-1 text-zinc-400 font-mono mb-1"
                                style={{ fontSize: `${Math.max(10, Math.round(11 * baseScale))}px` }}
                              >
                                <span className="flex items-center gap-1 font-semibold">
                                  <Clock className="w-3 h-3 text-zinc-400" />
                                  {event.start} ~ {event.end}
                                </span>
                              </div>
                              <div
                                className="font-semibold text-white/95 leading-snug line-clamp-2"
                                style={{ fontSize: `${Math.max(12, Math.round(12.5 * baseScale))}px` }}
                              >
                                {event.title}
                              </div>
                              {event.note && (
                                <div
                                  className="text-zinc-400 mt-1 line-clamp-1 opacity-80"
                                  style={{ fontSize: `${Math.max(9, Math.round(10 * baseScale))}px` }}
                                >
                                  {event.note}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ================= 할 일 스케줄 렌더링 ================= */
            <div className="flex-1 min-h-0 flex flex-col p-5 overflow-hidden">
              <div
                className={`grid gap-4 h-full min-h-0 ${
                  todoColumns === 2
                    ? 'grid-cols-2'
                    : todoColumns === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                }`}
              >
                {(todoData.sections || []).map((section) => {
                  const tag = getTagData(section.color || 'blue');
                  const visibleItems = (section.items || []).filter((item) => {
                    if (completedStyle === 'hide' && item.completed) return false;
                    return true;
                  });

                  return (
                    <div
                      key={section.id}
                      className="flex flex-col rounded-xl bg-white/[0.03] border border-white/5 p-4 overflow-hidden"
                    >
                      {/* Section Header */}
                      {showCategoryHeader && (
                        <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10 flex-shrink-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: tag.dot }}
                            />
                            <h3
                              className="font-bold text-white tracking-wide"
                              style={{ fontSize: `${Math.max(13, Math.round(14 * baseScale))}px` }}
                            >
                              {section.title}
                            </h3>
                          </div>
                          <span
                            className="px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 font-mono"
                            style={{ fontSize: `${Math.max(10, Math.round(11 * baseScale))}px` }}
                          >
                            {visibleItems.filter((i) => !i.completed).length}개 남음
                          </span>
                        </div>
                      )}

                      {/* Items List */}
                      <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-y-auto">
                        {visibleItems.length === 0 ? (
                          <div className="flex-1 flex items-center justify-center text-xs text-zinc-500/40 italic">
                            할 일 목록이 비어있습니다.
                          </div>
                        ) : (
                          visibleItems.map((item) => {
                            const isDimmed = item.completed && completedStyle === 'dim';
                            const isStriked = item.completed && completedStyle === 'strike';

                            return (
                              <div
                                key={item.id}
                                className={`flex items-start gap-2.5 p-2 rounded-lg transition-all flex-shrink-0 ${
                                  item.completed
                                    ? isDimmed
                                      ? 'opacity-40 bg-white/[0.01]'
                                      : 'bg-white/[0.02]'
                                    : 'bg-white/[0.05]'
                                }`}
                              >
                                <div
                                  className={`rounded mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${
                                    item.completed
                                      ? 'bg-blue-600 text-white'
                                      : 'border border-zinc-500 bg-transparent'
                                  }`}
                                  style={{
                                    width: `${Math.max(15, Math.round(16 * baseScale))}px`,
                                    height: `${Math.max(15, Math.round(16 * baseScale))}px`,
                                  }}
                                >
                                  {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div
                                    className={`font-medium leading-snug break-words ${
                                      item.completed
                                        ? isStriked
                                          ? 'line-through text-zinc-400'
                                          : 'text-zinc-300'
                                        : 'text-zinc-100'
                                    }`}
                                    style={{ fontSize: `${Math.max(11, Math.round(12 * baseScale))}px` }}
                                  >
                                    {item.text}
                                  </div>
                                </div>

                                {showPriorityBadge && item.priority && (
                                  <span
                                    className={`px-1.5 py-0.5 rounded font-mono uppercase tracking-wider font-semibold flex-shrink-0 ${
                                      item.priority === 'high'
                                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                        : item.priority === 'medium'
                                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                    }`}
                                    style={{ fontSize: `${Math.max(8, Math.round(9 * baseScale))}px` }}
                                  >
                                    {item.priority}
                                  </span>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Subtle Bottom watermark / credit */}
      <footer className="h-6 px-6 z-10 flex items-center justify-between text-zinc-500/40 font-mono text-[10px] tracking-wider pointer-events-none flex-shrink-0">
        <span>DESKCANVAS STUDIO</span>
        <span>{resolutionWidth} × {resolutionHeight} • 16:9 HD WALLPAPER</span>
      </footer>
    </div>
  );
};
