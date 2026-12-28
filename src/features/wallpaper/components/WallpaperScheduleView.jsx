import React from 'react';
import { getTagData } from '@/shared/constants/colors';
import { hexToRgba, blendHexToRgba } from '@/shared/utils/colorUtils';
import {
  DAYS_OF_WEEK,
  parseTimeToMinutes,
  groupConnectedEvents,
  layoutConnectedTimelineEvents,
  getActiveSchedule,
} from '@/features/schedule';

export const WallpaperScheduleView = ({
  scheduleData,
  scheduleViewType,
  scheduleEventOpacity,
  cardBgColor,
  isCardDark,
  baseScale,
}) => {
  const activeSchedule = getActiveSchedule(scheduleData);
  const allEvents = activeSchedule.items || [];
  const startMins = allEvents.map((i) => parseTimeToMinutes(i.start, 9 * 60));
  const endMins = allEvents.map((i) => parseTimeToMinutes(i.end, 10 * 60));

  const configuredStart = activeSchedule.startHour ?? 9;
  const configuredEnd = activeSchedule.endHour ?? 22;
  const effectiveStartHour =
    allEvents.length > 0
      ? Math.min(configuredStart, Math.floor(Math.min(...startMins) / 60))
      : configuredStart;
  const effectiveEndHour =
    allEvents.length > 0
      ? Math.max(configuredEnd, Math.ceil(Math.max(...endMins) / 60))
      : configuredEnd;
  const baseCardHex = cardBgColor || (isCardDark ? '#16211c' : '#fdfbf7');

  const timetableHours = Array.from(
    { length: Math.max(1, effectiveEndHour - effectiveStartHour) },
    (_, idx) => effectiveStartHour + idx
  );

  const timeColWidth = Math.round(42 * baseScale);
  const connectedGroups = groupConnectedEvents(allEvents);
  const layoutTimelineItems = layoutConnectedTimelineEvents(
    connectedGroups,
    effectiveStartHour,
    effectiveEndHour
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col p-4 overflow-hidden">
      {/* Day Headers */}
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

      {/* Body */}
      {scheduleViewType === 'card' ? (
        <div className="flex-1 min-h-0 grid grid-cols-7 gap-2 pt-2.5 overflow-hidden">
          {DAYS_OF_WEEK.map((day) => {
            const dayEvents = allEvents
              .filter((item) =>
                Array.isArray(item.days) && item.days.length > 0
                  ? item.days.includes(day.key)
                  : item.day === day.key
              )
              .sort((a, b) => parseTimeToMinutes(a.start) - parseTimeToMinutes(b.start));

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
                    const startM = parseTimeToMinutes(event.start, 9 * 60);
                    const endM = parseTimeToMinutes(event.end, 10 * 60);
                    const durHours = Math.max(0.5, (endM - startM) / 60);

                    return (
                      <div
                        key={event.id}
                        className="rounded-md p-2 transition-all relative overflow-hidden flex-shrink-0 border flex flex-col justify-between shadow-xs"
                        style={{
                          borderLeft: `${Math.max(3, Math.round(3.5 * baseScale))}px solid ${tag.dot}`,
                          minHeight: `${Math.round(Math.max(46, 38 + (durHours - 1) * 24) * baseScale)}px`,
                          backgroundColor: blendHexToRgba(
                            baseCardHex,
                            tag.dot,
                            isCardDark ? 0.28 : 0.16,
                            scheduleEventOpacity
                          ),
                          borderColor: hexToRgba(tag.dot, isCardDark ? 0.42 : 0.3),
                        }}
                      >
                        <div
                          className="flex items-center justify-between font-mono mb-0.5"
                          style={{
                            fontSize: `${Math.max(9, Math.round(10.5 * baseScale))}px`,
                            color: tag.dot,
                          }}
                        >
                          <span className="font-semibold">{event.start} ~ {event.end}</span>
                        </div>
                        <div
                          className={`font-medium leading-snug line-clamp-2 ${
                            isCardDark ? 'text-[#f0f2f8]' : 'text-[#1e2025]'
                          }`}
                          style={{ fontSize: `${Math.max(11, Math.round(12 * baseScale))}px` }}
                        >
                          {event.title}
                        </div>
                        {event.note && (
                          <div
                            className={`mt-0.5 line-clamp-1 ${
                              isCardDark ? 'text-zinc-400' : 'text-zinc-600'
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

          {/* 7-Day Timeline Grid */}
          <div className="relative flex-1 h-full overflow-hidden">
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
                      borderLeft: `${Math.max(3, Math.round(3.5 * baseScale))}px solid ${tag.dot}`,
                      backgroundColor: blendHexToRgba(
                        baseCardHex,
                        tag.dot,
                        isCardDark ? 0.28 : 0.16,
                        scheduleEventOpacity
                      ),
                      borderColor: hexToRgba(tag.dot, isCardDark ? 0.42 : 0.3),
                    }}
                    className="absolute rounded p-1.5 flex flex-col justify-between transition-all overflow-hidden border shadow-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 leading-none font-mono">
                        <span
                          className="font-semibold tracking-tight"
                          style={{
                            fontSize: `${Math.max(8, Math.round(9 * baseScale))}px`,
                            color: tag.dot,
                          }}
                        >
                          {group.start}~{group.end}
                        </span>
                      </div>
                      <div
                        className={`font-medium leading-tight truncate mt-0.5 ${
                          isCardDark ? 'text-[#f0f2f8]' : 'text-[#1e2025]'
                        }`}
                        style={{ fontSize: `${Math.max(9.5, Math.round(11 * baseScale))}px` }}
                      >
                        {group.title}
                      </div>
                    </div>

                    {group.note && item.heightPercent >= 8 && (
                      <div
                        className={`truncate opacity-80 leading-none mt-auto pt-0.5 ${
                          isCardDark ? 'text-zinc-400' : 'text-zinc-600'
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
  );
};
