import { DAYS_OF_WEEK } from '../constants.js';
import { DAY_INDEX, parseTimeToMinutes } from './scheduleLayout.js';

// 15-minute increments to match drag-to-resize and drag-to-create snap granularity
const BASE_TIME_OPTIONS = (() => {
  const options = [];
  for (let h = 0; h <= 23; h++) {
    const hh = String(h).padStart(2, '0');
    options.push(`${hh}:00`, `${hh}:15`, `${hh}:30`, `${hh}:45`);
  }
  options.push('24:00');
  return options;
})();

export function buildScheduleTimeOptions(extraTimes = []) {
  const set = new Set(BASE_TIME_OPTIONS);
  extraTimes.forEach((t) => {
    if (t && typeof t === 'string' && /^\d{2}:\d{2}$/.test(t)) {
      set.add(t);
    }
  });
  return Array.from(set).sort((a, b) => parseTimeToMinutes(a) - parseTimeToMinutes(b));
}

export function sortDaysCanonically(days = []) {
  return [...new Set(days)].sort((a, b) => (DAY_INDEX[a] ?? 99) - (DAY_INDEX[b] ?? 99));
}

export function formatScheduleDuration(start, end) {
  const diff = parseTimeToMinutes(end) - parseTimeToMinutes(start);
  if (diff <= 0) return null;
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;
  if (hrs > 0 && mins > 0) return `${hrs}시간 ${mins}분`;
  if (hrs > 0) return `${hrs}시간`;
  return `${mins}분`;
}

export function findScheduleConflict({
  selectedDays,
  start,
  end,
  existingItems = [],
  ignoredIds = [],
}) {
  const startM = parseTimeToMinutes(start);
  const endM = parseTimeToMinutes(end);

  for (const dKey of selectedDays) {
    const dayConflicting = existingItems.find((other) => {
      if (ignoredIds.includes(other.id)) return false;
      const otherDays =
        Array.isArray(other.days) && other.days.length > 0 ? other.days : [other.day];
      if (!otherDays.includes(dKey)) return false;

      const oStart = parseTimeToMinutes(other.start);
      const oEnd = parseTimeToMinutes(other.end);
      return startM < oEnd && endM > oStart;
    });

    if (dayConflicting) {
      const dObj = DAYS_OF_WEEK.find((d) => d.key === dKey);
      return {
        dayKey: dKey,
        dayLabel: dObj ? dObj.label : dKey,
        conflictingItem: dayConflicting,
      };
    }
  }

  return null;
}
