import React from 'react';
import { DAYS_OF_WEEK, COLOR_TAGS, GRADIENT_PRESETS } from '../constants/defaults';
import { isDarkColor, hexToRgba } from '../utils/colorUtils';
import {
  DAY_INDEX,
  INDEX_TO_DAY,
  parseTimeToMinutes,
  formatMinutesToTime,
  groupConnectedEvents,
  getActiveSchedule,
} from '../utils/scheduleLayout';
import { Check } from 'lucide-react';

// Layout connected multi-day events on the timeline canvas
const layoutConnectedTimelineEvents = (groups, startHour, endHour) => {
  if (!groups || groups.length === 0) return [];

  const minBoundary = startHour * 60;
  const maxBoundary = endHour * 60;
  const totalSpan = maxBoundary - minBoundary;

  if (totalSpan <= 0) return [];

  const parsed = groups
    .map((group) => {
      const startM = parseTimeToMinutes(group.start, minBoundary);
      const rawEndM = parseTimeToMinutes(group.end, minBoundary + 60);
      const endM = Math.max(startM + 15, rawEndM);
      const spanDays = group.endDayIdx - group.startDayIdx + 1;

      return {
        group,
        startM,
        endM,
        duration: endM - startM,
        startDayIdx: group.startDayIdx,
        endDayIdx: group.endDayIdx,
        spanDays,
      };
    })
    .filter((item) => item.endM > minBoundary && item.startM < maxBoundary);

  if (parsed.length === 0) return [];

  // Sort strictly in chronological order by start time
  parsed.sort((a, b) => a.startM - b.startM || b.duration - a.duration);

  // Group overlaps by day to assign sub-columns
  const dayOverlaps = Array.from({ length: 7 }, () => []);
  parsed.forEach((item, itemIdx) => {
    for (let d = item.startDayIdx; d <= item.endDayIdx; d++) {
      if (d >= 0 && d < 7) {
        dayOverlaps[d].push({ itemIdx, startM: item.startM, endM: item.endM });
      }
    }
  });

  const itemSubCols = parsed.map(() => ({ subCol: 0, totalSubCols: 1 }));

  dayOverlaps.forEach((dayItems) => {
    if (dayItems.length <= 1) return;

    dayItems.sort((a, b) => a.startM - b.startM || b.endM - a.endM);

    const clusters = [];
    let currentCluster = [];
    let clusterEnd = -1;

    dayItems.forEach((dItem) => {
      if (currentCluster.length === 0) {
        currentCluster = [dItem];
        clusterEnd = dItem.endM;
      } else if (dItem.startM < clusterEnd) {
        currentCluster.push(dItem);
        clusterEnd = Math.max(clusterEnd, dItem.endM);
      } else {
        clusters.push(currentCluster);
        currentCluster = [dItem];
        clusterEnd = dItem.endM;
      }
    });
    if (currentCluster.length > 0) {
      clusters.push(currentCluster);
    }

    clusters.forEach((cluster) => {
      if (cluster.length <= 1) return;
      const colEnds = [];
      cluster.forEach((dItem) => {
        let placedCol = -1;
        for (let c = 0; c < colEnds.length; c++) {
          if (colEnds[c] <= dItem.startM) {
            placedCol = c;
            colEnds[c] = dItem.endM;
            break;
          }
        }
        if (placedCol === -1) {
          placedCol = colEnds.length;
          colEnds.push(dItem.endM);
        }
        const total = colEnds.length;
        cluster.forEach((ci) => {
          if (total > itemSubCols[ci.itemIdx].totalSubCols) {
            itemSubCols[ci.itemIdx].totalSubCols = total;
          }
        });
        if (placedCol > itemSubCols[dItem.itemIdx].subCol) {
          itemSubCols[dItem.itemIdx].subCol = placedCol;
        }
      });
    });
  });

  return parsed.map((item, idx) => {
    const clampedStart = Math.max(minBoundary, item.startM);
    const clampedEnd = Math.min(maxBoundary, item.endM);

    const topPercent = ((clampedStart - minBoundary) / totalSpan) * 100;
    const heightPercent = Math.max(3.2, ((clampedEnd - clampedStart) / totalSpan) * 100);

    const { subCol, totalSubCols } = itemSubCols[idx];

    let leftPercent;
    let widthPercent;

    if (item.spanDays === 1) {
      const colWidth = 100 / 7;
      const subWidth = colWidth / totalSubCols;
      leftPercent = item.startDayIdx * colWidth + subCol * subWidth;
      widthPercent = subWidth;
    } else {
      leftPercent = (item.startDayIdx / 7) * 100;
      widthPercent = (item.spanDays / 7) * 100;
    }

    return {
      group: item.group,
      topPercent,
      heightPercent,
      leftPercent,
      widthPercent,
      spanDays: item.spanDays,
    };
  });
};

export const CanvasWallpaperContent = ({
  mode,
  scheduleData,
  todoData,
  styleSettings,
  isExport = false,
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
    resolutionWidth = 1920,
    resolutionHeight = 1080,
  } = styleSettings;

  // Background style computation & luminance detection
  const currentPreset = GRADIENT_PRESETS.find((p) => p.id === gradientPreset);
  const isBgDark =
    bgType === 'solid'
      ? isDarkColor(bgColor)
      : currentPreset
      ? currentPreset.isDark
      : isDarkColor(customGradient?.from || '#1b2621');

  const getBackgroundStyle = () => {
    if (bgType === 'solid') {
      return { backgroundColor: bgColor };
    }
    if (gradientPreset === 'custom') {
      return {
        background: `linear-gradient(${customGradient?.angle || 135}deg, ${customGradient?.from || '#1b2621'} 0%, ${customGradient?.to || '#25352e'} 100%)`,
      };
    }
    const found = GRADIENT_PRESETS.find((p) => p.id === gradientPreset);
    return {
      background:
        found?.css ||
        'linear-gradient(135deg, #1b2621 0%, #25352e 50%, #17211d 100%)',
    };
  };

  // Card custom color, opacity & contrast detection
  const effectiveCardBg = cardBgColor || (isBgDark ? '#16211c' : '#fdfbf7');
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

  const getBorderRadiusStyle = () => {
    switch (borderRadius) {
      case 'none':
        return 'rounded-none';
      case 'md':
        return 'rounded-lg';
      case '3xl':
        return 'rounded-3xl';
      case 'xl':
      default:
        return 'rounded-xl';
    }
  };

  const getTagData = (tagId) => {
    return COLOR_TAGS.find((t) => t.id === tagId) || COLOR_TAGS[0];
  };

  const baseScale = resolutionHeight / 1080;

  // Custom widget dimensions and placement calculations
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

  // Header text visibility & resolution
  const subtitle = wallpaperSubtitle ?? quoteText ?? 'Stay focused, stay consistent';
  const isTitleActive = showTitle ?? true;
  const isSubtitleActive = showSubtitle ?? styleSettings.showQuote ?? true;
  const shouldRenderHeader =
    showHeader &&
    ((isTitleActive && Boolean(wallpaperTitle?.trim())) ||
      (isSubtitleActive && Boolean(subtitle?.trim())));

  // Resolve active schedule for timeline & card rendering
  const activeSchedule = getActiveSchedule(scheduleData);
  const allEvents = activeSchedule.items || [];
  const startMins = allEvents.map((i) => parseTimeToMinutes(i.start, 9 * 60));
  const endMins = allEvents.map((i) => parseTimeToMinutes(i.end, 10 * 60));

  const minEventHour = startMins.length > 0 ? Math.floor(Math.min(...startMins) / 60) : 9;
  const maxEventHour = endMins.length > 0 ? Math.ceil(Math.max(...endMins) / 60) : 22;

  const effectiveStartHour = Math.min(activeSchedule.startHour ?? 9, minEventHour);
  const effectiveEndHour = Math.max(activeSchedule.endHour ?? 22, maxEventHour);

  const timetableHours = [];
  for (let h = effectiveStartHour; h < effectiveEndHour; h++) {
    timetableHours.push(h);
  }

  const timeColWidth = Math.round(42 * baseScale);

  // Group multi-day connected events
  const connectedGroups = groupConnectedEvents(activeSchedule.items || []);
  const layoutTimelineItems = layoutConnectedTimelineEvents(
    connectedGroups,
    effectiveStartHour,
    effectiveEndHour
  );

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none box-border ${getFontFamilyClass()}`}
      style={{
        ...getBackgroundStyle(),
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
        {/* Top Widget Header - Only rendered if header texts are enabled */}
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

        {/* Main Card Content */}
        <main
          className={`flex-1 min-h-0 w-full flex flex-col ${getBorderRadiusStyle()} transition-all overflow-hidden`}
          style={glassStyle}
        >
          {mode === 'weekly' ? (
            /* ================= 1주 스케줄 렌더링 (좌우 연결 & 시간대/순서 정렬) ================= */
            <div className="flex-1 min-h-0 flex flex-col p-4 overflow-hidden">
              {/* Day Headers (with optional left time axis spacer) */}
              <div
                className={`grid pb-2 border-b text-center flex-shrink-0 ${
                  isCardDark ? 'border-white/[0.06]' : 'border-black/[0.06]'
                }`}
                style={{
                  gridTemplateColumns:
                    scheduleViewType === 'card'
                      ? 'repeat(7, minmax(0, 1fr))'
                      : `${timeColWidth}px repeat(7, minmax(0, 1fr))`,
                  gap: `${Math.round(8 * baseScale)}px`,
                }}
              >
                {scheduleViewType !== 'card' && (
                  <div className="flex items-center justify-center font-mono text-[9px] uppercase tracking-wider text-[#7d8191] opacity-70">
                    TIME
                  </div>
                )}
                {DAYS_OF_WEEK.map((day) => (
                  <div key={day.key} className="py-0.5 px-1 rounded transition-colors">
                    <div
                      className={`uppercase tracking-widest font-mono ${
                        isCardDark ? 'text-[#828796]' : 'text-[#7c8192]'
                      }`}
                      style={{ fontSize: `${Math.max(9.5, Math.round(10.5 * baseScale))}px` }}
                    >
                      {day.en}
                    </div>
                    <div
                      className={`font-semibold mt-0.5 ${
                        isCardDark ? 'text-[#d6d9e2]' : 'text-[#282b33]'
                      }`}
                      style={{ fontSize: `${Math.max(11.5, Math.round(13 * baseScale))}px` }}
                    >
                      {day.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Day Columns Body */}
              {scheduleViewType === 'card' ? (
                /* Card Stack View: Chronologically sorted */
                <div className="flex-1 min-h-0 grid grid-cols-7 gap-2 pt-2.5 overflow-hidden">
                  {DAYS_OF_WEEK.map((day) => {
                    const dayEvents = (activeSchedule.items || [])
                      .filter((item) => item.day === day.key)
                      .sort(
                        (a, b) =>
                          parseTimeToMinutes(a.start) - parseTimeToMinutes(b.start)
                      );

                    return (
                      <div
                        key={day.key}
                        className={`flex flex-col gap-1.5 overflow-y-auto rounded-lg p-1.5 border ${
                          isCardDark
                            ? 'bg-white/[0.025] border-white/[0.05]'
                            : 'bg-black/[0.02] border-black/[0.05]'
                        }`}
                      >
                        {dayEvents.length === 0 ? (
                          <div
                            className={`flex-1 flex items-center justify-center text-xs ${
                              isCardDark ? 'text-zinc-600/40' : 'text-zinc-400/50'
                            }`}
                          >
                            -
                          </div>
                        ) : (
                          dayEvents.map((event) => {
                            const tag = getTagData(event.tag);
                            const [sh, sm] = (event.start || '09:00').split(':').map(Number);
                            const [eh, em] = (event.end || '10:00').split(':').map(Number);
                            const startM = (isNaN(sh) ? 9 : sh) * 60 + (isNaN(sm) ? 0 : sm);
                            const endM = (isNaN(eh) ? 10 : eh) * 60 + (isNaN(em) ? 0 : em);
                            const durHours = Math.max(0.5, (endM - startM) / 60);

                            return (
                              <div
                                key={event.id}
                                className="rounded-md p-2 transition-all relative overflow-hidden flex-shrink-0 border flex flex-col justify-between shadow-sm"
                                style={{
                                  borderLeft: `2.5px solid ${tag.dot}`,
                                  minHeight: `${Math.round(Math.max(46, 38 + (durHours - 1) * 24) * baseScale)}px`,
                                  backgroundColor: isCardDark
                                    ? hexToRgba('#242633', scheduleEventOpacity)
                                    : hexToRgba('#ffffff', scheduleEventOpacity),
                                  borderColor: isCardDark
                                    ? hexToRgba('#353849', Math.max(15, scheduleEventOpacity))
                                    : hexToRgba('#e0e3eb', Math.max(15, scheduleEventOpacity)),
                                }}
                              >
                                <div
                                  className={`flex items-center justify-between font-mono mb-0.5 ${
                                    isCardDark ? 'text-[#9ca1b2]' : 'text-[#5f6575]'
                                  }`}
                                  style={{ fontSize: `${Math.max(9, Math.round(10.5 * baseScale))}px` }}
                                >
                                  <span>{event.start} ~ {event.end}</span>
                                </div>
                                <div
                                  className={`font-medium leading-snug line-clamp-2 ${
                                    isCardDark ? 'text-[#e8eaf0]' : 'text-[#282b33]'
                                  }`}
                                  style={{ fontSize: `${Math.max(11, Math.round(12 * baseScale))}px` }}
                                >
                                  {event.title}
                                </div>
                                {event.note && (
                                  <div
                                    className={`mt-0.5 line-clamp-1 ${
                                      isCardDark ? 'text-[#888d9e]' : 'text-[#6e7484]'
                                    }`}
                                    style={{ fontSize: `${Math.max(8.5, Math.round(9.5 * baseScale))}px` }}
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
              ) : (
                /* Timeline Grid View: With Multi-Day Connected Horizontal Events */
                <div
                  className="flex-1 min-h-0 grid pt-2 relative overflow-hidden"
                  style={{
                    gridTemplateColumns: `${timeColWidth}px 1fr`,
                    gap: `${Math.round(8 * baseScale)}px`,
                  }}
                >
                  {/* Time Axis Column */}
                  <div
                    className={`relative h-full flex flex-col justify-between pr-1 border-r select-none ${
                      isCardDark ? 'border-white/[0.06]' : 'border-black/[0.06]'
                    }`}
                  >
                    {timetableHours.map((hour) => (
                      <div
                        key={hour}
                        style={{ height: `${100 / timetableHours.length}%` }}
                        className={`text-right font-mono text-[9px] pt-0.5 leading-none pr-1 ${
                          isCardDark ? 'text-[#828796]' : 'text-[#7c8192]'
                        }`}
                      >
                        {String(hour).padStart(2, '0')}:00
                      </div>
                    ))}
                  </div>

                  {/* 7 Days Canvas with Background Guidelines & Connected Horizontal Events */}
                  <div className="relative flex-1 h-full overflow-hidden">
                    {/* Layer 1: Background 7 Day Columns with Hour Dividers */}
                    <div className="grid grid-cols-7 h-full w-full absolute inset-0">
                      {DAYS_OF_WEEK.map((day) => (
                        <div
                          key={day.key}
                          className={`relative h-full border-r last:border-r-0 ${
                            isCardDark ? 'border-white/[0.05]' : 'border-black/[0.05]'
                          }`}
                        >
                          {timetableHours.map((hour) => (
                            <div
                              key={hour}
                              style={{ height: `${100 / timetableHours.length}%` }}
                              className={`border-b ${
                                isCardDark ? 'border-white/[0.035]' : 'border-black/[0.035]'
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>

                    {/* Layer 2: Connected Events (Can span horizontally across days!) */}
                    <div className="absolute inset-0 z-10">
                      {layoutTimelineItems.map((item) => {
                        const group = item.group;
                        const tag = getTagData(group.tag);

                        return (
                          <div
                            key={group.id}
                            style={{
                              top: `${item.topPercent}%`,
                              height: `${item.heightPercent}%`,
                              left: `calc(${item.leftPercent}% + 2px)`,
                              width: `calc(${item.widthPercent}% - 4px)`,
                              borderLeft: `${Math.max(2.5, Math.round(3 * baseScale))}px solid ${tag.dot}`,
                              backgroundColor: isCardDark
                                ? hexToRgba('#242633', scheduleEventOpacity)
                                : hexToRgba('#ffffff', scheduleEventOpacity),
                              borderColor: isCardDark
                                ? hexToRgba('#353849', Math.max(15, scheduleEventOpacity))
                                : hexToRgba('#e0e3eb', Math.max(15, scheduleEventOpacity)),
                            }}
                            className="absolute rounded p-1.5 flex flex-col justify-between transition-all overflow-hidden border shadow-sm"
                          >
                            <div className="min-w-0">
                              {/* Time slot & Span Badge */}
                              <div className="flex items-center gap-1.5 leading-none">
                                <span
                                  className={`font-mono tracking-tight ${
                                    isCardDark ? 'text-[#9ca1b2]' : 'text-[#5f6575]'
                                  }`}
                                  style={{ fontSize: `${Math.max(8, Math.round(9 * baseScale))}px` }}
                                >
                                  {group.start}~{group.end}
                                </span>
                                {item.spanDays > 1 && (
                                  <span
                                    className="px-1 py-0.2 rounded bg-[#5ea881]/20 text-[#71cf9d] font-sans font-semibold tracking-normal"
                                    style={{ fontSize: `${Math.max(7.5, Math.round(8 * baseScale))}px` }}
                                  >
                                    {DAYS_OF_WEEK[group.startDayIdx].short}~{DAYS_OF_WEEK[group.endDayIdx].short} ({item.spanDays}일)
                                  </span>
                                )}
                              </div>

                              {/* Title */}
                              <div
                                className={`font-medium leading-tight truncate mt-0.5 ${
                                  isCardDark ? 'text-[#edf0f7]' : 'text-[#282b33]'
                                }`}
                                style={{ fontSize: `${Math.max(9.5, Math.round(11 * baseScale))}px` }}
                              >
                                {group.title}
                              </div>
                            </div>

                            {/* Note if enough height */}
                            {group.note && item.heightPercent >= 8 && (
                              <div
                                className={`truncate opacity-80 leading-none mt-auto pt-0.5 ${
                                  isCardDark ? 'text-[#888d9e]' : 'text-[#6e7484]'
                                }`}
                                style={{ fontSize: `${Math.max(7.5, Math.round(8.5 * baseScale))}px` }}
                              >
                                {group.note}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ================= 할 일 스케줄 렌더링 ================= */
            <div className="flex-1 min-h-0 flex flex-col p-4 overflow-hidden">
              <div
                className={`grid gap-3 h-full min-h-0 ${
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
                      className={`flex flex-col rounded-lg p-3 overflow-hidden border ${
                        isCardDark
                          ? 'bg-white/[0.025] border-white/[0.05]'
                          : 'bg-black/[0.02] border-black/[0.05]'
                      }`}
                    >
                      {/* Section Header */}
                      {showCategoryHeader && (
                        <div
                          className={`flex items-center justify-between pb-2 mb-1.5 border-b flex-shrink-0 ${
                            isCardDark ? 'border-white/[0.05]' : 'border-black/[0.05]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: tag.dot }}
                            />
                            <h3
                              className={`font-semibold ${
                                isCardDark ? 'text-[#d8dbe4]' : 'text-[#282b33]'
                              }`}
                              style={{ fontSize: `${Math.max(12, Math.round(13 * baseScale))}px` }}
                            >
                              {section.title}
                            </h3>
                          </div>
                          <span
                            className={`font-mono text-[10px] ${
                              isCardDark ? 'text-[#888d9e]' : 'text-[#6e7484]'
                            }`}
                            style={{ fontSize: `${Math.max(9, Math.round(10 * baseScale))}px` }}
                          >
                            {visibleItems.filter((i) => !i.completed).length}개
                          </span>
                        </div>
                      )}

                      {/* Items List */}
                      <div className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto">
                        {visibleItems.length === 0 ? (
                          <div
                            className={`flex-1 flex items-center justify-center text-xs ${
                              isCardDark ? 'text-zinc-600/40' : 'text-zinc-400/50'
                            }`}
                          >
                            -
                          </div>
                        ) : (
                          visibleItems.map((item) => {
                            const isDimmed = item.completed && completedStyle === 'dim';
                            const isStriked = item.completed && completedStyle === 'strike';

                            return (
                              <div
                                key={item.id}
                                className={`flex items-start gap-2 p-1.5 rounded transition-all flex-shrink-0 ${
                                  item.completed
                                    ? isDimmed
                                      ? 'opacity-30'
                                      : 'opacity-50'
                                    : isCardDark
                                    ? 'bg-white/[0.045] border border-white/[0.06]'
                                    : 'bg-white/75 border border-black/[0.05] shadow-xs'
                                }`}
                              >
                                <div
                                  className={`rounded mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${
                                    item.completed
                                      ? isCardDark
                                        ? 'bg-[#5ea881] text-[#121815]'
                                        : 'bg-[#5e8072] text-white'
                                      : isCardDark
                                      ? 'border border-[#555a6a] bg-transparent'
                                      : 'border border-[#9da2b2] bg-white/60'
                                  }`}
                                  style={{
                                    width: `${Math.max(14, Math.round(14 * baseScale))}px`,
                                    height: `${Math.max(14, Math.round(14 * baseScale))}px`,
                                  }}
                                >
                                  {item.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div
                                    className={`leading-snug break-words ${
                                      item.completed
                                        ? isStriked
                                          ? isCardDark
                                            ? 'line-through text-[#7c808f]'
                                            : 'line-through text-[#8a90a0]'
                                          : isCardDark
                                          ? 'text-[#8a8f9f]'
                                          : 'text-[#6e7484]'
                                        : isCardDark
                                        ? 'text-[#dce0ea]'
                                        : 'text-[#282b33]'
                                    }`}
                                    style={{ fontSize: `${Math.max(10.5, Math.round(11.5 * baseScale))}px` }}
                                  >
                                    {item.text}
                                  </div>
                                </div>

                                {showPriorityBadge && item.priority && (
                                  <span
                                    className={`font-mono uppercase flex-shrink-0 ${
                                      item.priority === 'high'
                                        ? isCardDark
                                          ? 'text-[#e07a7a]'
                                          : 'text-[#c25050]'
                                        : item.priority === 'medium'
                                        ? isCardDark
                                          ? 'text-[#dfa658]'
                                          : 'text-[#b8782a]'
                                        : isCardDark
                                        ? 'text-[#7e8596]'
                                        : 'text-[#828898]'
                                    }`}
                                    style={{ fontSize: `${Math.max(8, Math.round(8.5 * baseScale))}px` }}
                                  >
                                    {item.priority[0].toUpperCase()}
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
        </main>
      </div>

      {/* Subtle Bottom watermark */}
      <footer
        className={`absolute bottom-1 right-6 left-6 h-5 flex items-center justify-between font-mono text-[9px] tracking-wider pointer-events-none ${
          isBgDark ? 'text-white/20' : 'text-black/25'
        }`}
      >
        <span>DESKCANVAS</span>
        <span>{resolutionWidth} × {resolutionHeight}</span>
      </footer>
    </div>
  );
};
