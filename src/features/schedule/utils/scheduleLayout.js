/**
 * Pure domain utilities for schedule time parsing, multi-day connected event grouping,
 * overlap sub-column solving, editor pixel layout, wallpaper percentage layout,
 * and backward-compatible multi-schedule normalization.
 */

export const DAY_INDEX = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 };
export const INDEX_TO_DAY = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const parseTimeToMinutes = (timeStr, fallback = 0) => {
  if (!timeStr || typeof timeStr !== 'string') return fallback;
  const [h, m] = timeStr.split(':').map(Number);
  const hour = Number.isNaN(h) ? 0 : h;
  const minute = Number.isNaN(m) ? 0 : m;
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

  const occurrences = [];
  items.forEach((item) => {
    const rawDays =
      Array.isArray(item.days) && item.days.length > 0
        ? item.days
        : [item.day || 'mon'];
    const itemDays = [...new Set(rawDays)];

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

  occurrences.sort((a, b) => {
    const sigA = `${a.title}__${a.start}__${a.end}__${a.tag}`;
    const sigB = `${b.title}__${b.start}__${b.end}__${b.tag}`;
    if (sigA !== sigB) return sigA.localeCompare(sigB);
    return a.dayIdx - b.dayIdx;
  });

  const connectedGroups = [];
  const usedGroupIds = new Set();
  const makeUniqueGroupId = (baseId, dayIdx) => {
    const key = String(baseId || `grp-${dayIdx}`);
    if (!usedGroupIds.has(key)) {
      usedGroupIds.add(key);
      return key;
    }
    const disambiguated = `${key}__${dayIdx}`;
    usedGroupIds.add(disambiguated);
    return disambiguated;
  };
  let currentGroup = null;

  occurrences.forEach((occ) => {
    const sig = `${occ.title}__${occ.start}__${occ.end}__${occ.tag}`;

    if (!currentGroup) {
      currentGroup = {
        id: makeUniqueGroupId(occ.item.id, occ.dayIdx),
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
      if (sig === currentSig && occ.dayIdx === currentGroup.endDayIdx + 1) {
        currentGroup.endDayIdx = occ.dayIdx;
        currentGroup.days.push(occ.dayKey);
        if (!currentGroup.note && occ.note) {
          currentGroup.note = occ.note;
        }
        if (!currentGroup.itemIds.includes(occ.item.id)) {
          currentGroup.itemIds.push(occ.item.id);
        }
        currentGroup.originalItems.push(occ.item);
      } else {
        connectedGroups.push(currentGroup);
        currentGroup = {
          id: makeUniqueGroupId(occ.item.id, occ.dayIdx),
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
 * Shared overlap sub-column solver used by both interactive editor and wallpaper timeline renderer
 */
function assignOverlapSubColumns(parsed) {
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

  return itemSubCols;
}

function computeHorizontalPercentages(item, subCol, totalSubCols) {
  if (item.spanDays === 1) {
    const colWidth = 100 / 7;
    const subWidth = colWidth / totalSubCols;
    return {
      leftPercent: item.startDayIdx * colWidth + subCol * subWidth,
      widthPercent: subWidth,
    };
  }
  return {
    leftPercent: (item.startDayIdx / 7) * 100,
    widthPercent: (item.spanDays / 7) * 100,
  };
}

/**
 * Calculates pixel-based timetable positions for the interactive ScheduleEditor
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

  const parsed = groups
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

      return {
        group,
        isLive,
        startM,
        endM,
        startDayIdx,
        endDayIdx,
        spanDays: endDayIdx - startDayIdx + 1,
      };
    })
    .filter((item) => item.endM > minBoundary && item.startM < maxBoundary);

  if (parsed.length === 0) return [];

  const itemSubCols = assignOverlapSubColumns(parsed);

  return parsed.map((item, idx) => {
    const clampedStart = Math.max(minBoundary, item.startM);
    const clampedEnd = Math.min(maxBoundary, item.endM);

    const top = ((clampedStart - minBoundary) / 60) * hourHeight;
    const height = Math.max(26, ((clampedEnd - clampedStart) / 60) * hourHeight - 3);

    const { subCol, totalSubCols } = itemSubCols[idx];
    const { leftPercent, widthPercent } = computeHorizontalPercentages(item, subCol, totalSubCols);

    return {
      group: item.group,
      isLive: item.isLive,
      startM: item.startM,
      endM: item.endM,
      startDayIdx: item.startDayIdx,
      endDayIdx: item.endDayIdx,
      spanDays: item.spanDays,
      top,
      height,
      leftPercent,
      widthPercent,
    };
  });
}

/**
 * Calculates percentage-based timeline positions for the wallpaper canvas renderer
 */
export function layoutConnectedTimelineEvents(groups, startHour, endHour) {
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

  parsed.sort((a, b) => a.startM - b.startM || b.duration - a.duration);

  const itemSubCols = assignOverlapSubColumns(parsed);

  return parsed.map((item, idx) => {
    const clampedStart = Math.max(minBoundary, item.startM);
    const clampedEnd = Math.min(maxBoundary, item.endM);

    const topPercent = ((clampedStart - minBoundary) / totalSpan) * 100;
    const heightPercent = Math.max(3.2, ((clampedEnd - clampedStart) / totalSpan) * 100);

    const { subCol, totalSubCols } = itemSubCols[idx];
    const { leftPercent, widthPercent } = computeHorizontalPercentages(item, subCol, totalSubCols);

    return {
      group: item.group,
      topPercent,
      heightPercent,
      leftPercent,
      widthPercent,
      spanDays: item.spanDays,
    };
  });
}

/**
 * Normalizes schedule data ensuring backward compatibility with single-schedule format
 * and returning a valid multi-schedule structure: { activeScheduleId, schedules }
 */
export function normalizeScheduleData(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      activeScheduleId: 'default',
      schedules: [
        {
          id: 'default',
          name: '기본 스케줄',
          startHour: 9,
          endHour: 22,
          items: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ],
    };
  }

  if (Array.isArray(raw.schedules) && raw.schedules.length > 0) {
    const validSchedules = raw.schedules.map((s, idx) => ({
      id: s.id || `sch-${Date.now()}-${idx}`,
      name: (s.name && String(s.name).trim()) || `스케줄 ${idx + 1}`,
      startHour: Math.min(Math.max(0, s.startHour ?? 9), 23),
      endHour: Math.min(Math.max((s.startHour ?? 9) + 1, s.endHour ?? 22), 24),
      items: Array.isArray(s.items) ? s.items : [],
      createdAt: s.createdAt || Date.now(),
      updatedAt: s.updatedAt || Date.now(),
    }));

    const activeId = validSchedules.some((s) => s.id === raw.activeScheduleId)
      ? raw.activeScheduleId
      : validSchedules[0].id;

    return {
      activeScheduleId: activeId,
      schedules: validSchedules,
    };
  }

  // Legacy single-schedule format: { startHour, endHour, items }
  const legacyItems = Array.isArray(raw.items) ? raw.items : [];
  const legacyStart = Math.min(Math.max(0, raw.startHour ?? 9), 23);
  const legacyEnd = Math.min(Math.max(legacyStart + 1, raw.endHour ?? 22), 24);

  return {
    activeScheduleId: 'default',
    schedules: [
      {
        id: 'default',
        name: '기본 스케줄',
        startHour: legacyStart,
        endHour: legacyEnd,
        items: legacyItems,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ],
  };
}

/**
 * Returns the currently active schedule object { id, name, startHour, endHour, items, ... }
 */
export function getActiveSchedule(scheduleData) {
  if (!scheduleData) {
    return {
      id: 'default',
      name: '기본 스케줄',
      startHour: 9,
      endHour: 22,
      items: [],
    };
  }

  if (!scheduleData.schedules && Array.isArray(scheduleData.items)) {
    return {
      id: scheduleData.id || 'default',
      name: scheduleData.name || '기본 스케줄',
      startHour: scheduleData.startHour ?? 9,
      endHour: scheduleData.endHour ?? 22,
      items: scheduleData.items,
    };
  }

  const normalized = normalizeScheduleData(scheduleData);
  const active = normalized.schedules.find(
    (s) => s.id === normalized.activeScheduleId
  );
  return (
    active ||
    normalized.schedules[0] || {
      id: 'default',
      name: '기본 스케줄',
      startHour: 9,
      endHour: 22,
      items: [],
    }
  );
}
