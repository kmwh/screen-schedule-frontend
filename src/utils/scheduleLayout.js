/**
 * Utility functions for schedule layout, time parsing, and multi-day connected event grouping
 */

export const DAY_INDEX = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 };
export const INDEX_TO_DAY = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const parseTimeToMinutes = (timeStr, fallback = 0) => {
  if (!timeStr || typeof timeStr !== 'string') return fallback;
  const [h, m] = timeStr.split(':').map(Number);
  const hour = isNaN(h) ? 0 : h;
  const minute = isNaN(m) ? 0 : m;
  return hour * 60 + minute;
};

export const formatMinutesToTime = (totalMinutes) => {
  const clamped = Math.max(0, Math.min(24 * 60, totalMinutes));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

/**
 * Groups identical events across consecutive days into connected spanning groups
 */
export function groupConnectedEvents(items) {
  if (!items || items.length === 0) return [];

  // 1. Expand items into individual day occurrences
  const occurrences = [];
  items.forEach((item) => {
    const itemDays =
      Array.isArray(item.days) && item.days.length > 0
        ? item.days
        : [item.day || 'mon'];

    itemDays.forEach((d) => {
      const dayIdx = DAY_INDEX[d];
      if (dayIdx !== undefined) {
        occurrences.push({
          item,
          originalId: item.id,
          dayKey: d,
          dayIdx,
          title: (item.title || '').trim(),
          start: item.start || '09:00',
          end: item.end || '10:00',
          tag: item.tag || 'blue',
          note: item.note || '',
        });
      }
    });
  });

  // 2. Sort by signature (title, start, end, tag), then dayIdx
  occurrences.sort((a, b) => {
    const sigA = `${a.title}__${a.start}__${a.end}__${a.tag}`;
    const sigB = `${b.title}__${b.start}__${b.end}__${b.tag}`;
    if (sigA !== sigB) return sigA.localeCompare(sigB);
    return a.dayIdx - b.dayIdx;
  });

  // 3. Merge consecutive days with matching signature
  const connectedGroups = [];
  let currentGroup = null;

  occurrences.forEach((occ) => {
    const sig = `${occ.title}__${occ.start}__${occ.end}__${occ.tag}`;

    if (!currentGroup) {
      currentGroup = {
        id: occ.item.id,
        itemIds: [occ.item.id],
        title: occ.title,
        start: occ.start,
        end: occ.end,
        tag: occ.tag,
        note: occ.note,
        startDayIdx: occ.dayIdx,
        endDayIdx: occ.dayIdx,
        days: [occ.dayKey],
        originalItems: [occ.item],
      };
    } else {
      const currentSig = `${currentGroup.title}__${currentGroup.start}__${currentGroup.end}__${currentGroup.tag}`;
      // Same signature AND consecutive day
      if (sig === currentSig && occ.dayIdx === currentGroup.endDayIdx + 1) {
        currentGroup.endDayIdx = occ.dayIdx;
        currentGroup.days.push(occ.dayKey);
        if (!currentGroup.itemIds.includes(occ.item.id)) {
          currentGroup.itemIds.push(occ.item.id);
        }
        currentGroup.originalItems.push(occ.item);
      } else {
        connectedGroups.push(currentGroup);
        currentGroup = {
          id: occ.item.id,
          itemIds: [occ.item.id],
          title: occ.title,
          start: occ.start,
          end: occ.end,
          tag: occ.tag,
          note: occ.note,
          startDayIdx: occ.dayIdx,
          endDayIdx: occ.dayIdx,
          days: [occ.dayKey],
          originalItems: [occ.item],
        };
      }
    }
  });

  if (currentGroup) {
    connectedGroups.push(currentGroup);
  }

  return connectedGroups;
}

/**
 * Calculates timetable layout positions for connected spanning events
 */
export function layoutConnectedEvents(
  groups,
  startHour,
  endHour,
  hourHeight,
  liveResizing = null
) {
  if (!groups || groups.length === 0) return [];

  const minBoundary = startHour * 60;
  const maxBoundary = endHour * 60;

  return groups
    .map((group) => {
      const isLive = liveResizing && liveResizing.id === group.id;

      const startM = isLive
        ? liveResizing.currentStartM
        : parseTimeToMinutes(group.start, startHour * 60);
      const rawEndM = isLive
        ? liveResizing.currentEndM
        : parseTimeToMinutes(group.end, (startHour + 1) * 60);
      const endM = Math.max(startM + 15, rawEndM);

      const startDayIdx = isLive
        ? Math.min(liveResizing.currentStartDayIdx, liveResizing.currentEndDayIdx)
        : group.startDayIdx;
      const endDayIdx = isLive
        ? Math.max(liveResizing.currentStartDayIdx, liveResizing.currentEndDayIdx)
        : group.endDayIdx;

      const spanDays = endDayIdx - startDayIdx + 1;

      // Vertical positions
      const clampedStart = Math.max(minBoundary, startM);
      const clampedEnd = Math.min(maxBoundary, endM);

      const top = ((clampedStart - minBoundary) / 60) * hourHeight;
      const height = Math.max(26, ((clampedEnd - clampedStart) / 60) * hourHeight - 3);

      // Horizontal positions across 7 columns (each column = 100/7 %)
      const leftPercent = (startDayIdx / 7) * 100;
      const widthPercent = (spanDays / 7) * 100;

      return {
        group,
        isLive,
        startM,
        endM,
        startDayIdx,
        endDayIdx,
        spanDays,
        top,
        height,
        leftPercent,
        widthPercent,
      };
    })
    .filter((item) => item.endM > minBoundary && item.startM < maxBoundary);
}
