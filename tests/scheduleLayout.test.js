import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseTimeToMinutes,
  formatMinutesToTime,
  groupConnectedEvents,
  layoutConnectedEvents,
  layoutConnectedTimelineEvents,
  normalizeScheduleData,
  getActiveSchedule,
} from '../src/features/schedule/utils/scheduleLayout.js';

test('parseTimeToMinutes and formatMinutesToTime round-trip cleanly', () => {
  assert.equal(parseTimeToMinutes('09:30'), 570);
  assert.equal(parseTimeToMinutes('24:00'), 1440);
  assert.equal(parseTimeToMinutes(null, 540), 540);
  assert.equal(formatMinutesToTime(570), '09:30');
  assert.equal(formatMinutesToTime(-30), '00:00');
  assert.equal(formatMinutesToTime(1600), '24:00');
});

test('groupConnectedEvents merges identical consecutive days and splits non-consecutive days', () => {
  const items = [
    { id: '1', day: 'mon', start: '09:00', end: '10:00', title: 'Standup', tag: 'blue', note: '' },
    { id: '2', day: 'tue', start: '09:00', end: '10:00', title: 'Standup', tag: 'blue', note: '' },
    { id: '3', day: 'thu', start: '09:00', end: '10:00', title: 'Standup', tag: 'blue', note: '' },
    { id: '4', day: 'wed', start: '09:00', end: '10:00', title: 'Standup', tag: 'rose', note: '' },
  ];

  const groups = groupConnectedEvents(items);
  assert.equal(groups.length, 3);

  const monTue = groups.find((g) => g.startDayIdx === 0);
  assert.equal(monTue.endDayIdx, 1);
  assert.deepEqual(monTue.days, ['mon', 'tue']);
  assert.deepEqual(monTue.itemIds, ['1', '2']);
});

test('layoutConnectedEvents and layoutConnectedTimelineEvents separate overlapping single-day events', () => {
  const groups = groupConnectedEvents([
    { id: 'a', day: 'mon', start: '10:00', end: '12:00', title: 'Event A', tag: 'blue' },
    { id: 'b', day: 'mon', start: '11:00', end: '13:00', title: 'Event B', tag: 'rose' },
  ]);

  const editorLayout = layoutConnectedEvents(groups, 9, 18, 60);
  assert.equal(editorLayout.length, 2);
  assert.notEqual(editorLayout[0].leftPercent, editorLayout[1].leftPercent);
  assert.ok(editorLayout[0].widthPercent < 100 / 7);

  const canvasLayout = layoutConnectedTimelineEvents(groups, 9, 18);
  assert.equal(canvasLayout.length, 2);
  assert.notEqual(canvasLayout[0].leftPercent, canvasLayout[1].leftPercent);
  assert.ok(canvasLayout[0].topPercent >= 0 && canvasLayout[0].topPercent < 100);
});

test('normalizeScheduleData preserves backward compatibility with legacy single-schedule format', () => {
  const legacy = {
    startHour: 8,
    endHour: 20,
    items: [{ id: 'x', day: 'fri', start: '10:00', end: '11:00', title: 'Legacy', tag: 'blue' }],
  };

  const normalized = normalizeScheduleData(legacy);
  assert.equal(normalized.activeScheduleId, 'default');
  assert.equal(normalized.schedules.length, 1);
  assert.equal(normalized.schedules[0].startHour, 8);
  assert.equal(normalized.schedules[0].items.length, 1);

  const active = getActiveSchedule(normalized);
  assert.equal(active.id, 'default');
  assert.equal(active.items[0].title, 'Legacy');
});

test('normalizeScheduleData falls back to first schedule when activeScheduleId is missing', () => {
  const raw = {
    activeScheduleId: 'non-existent',
    schedules: [
      { id: 's1', name: '학기 시간표', startHour: 9, endHour: 18, items: [] },
      { id: 's2', name: '방학 루틴', startHour: 10, endHour: 22, items: [] },
    ],
  };

  const normalized = normalizeScheduleData(raw);
  assert.equal(normalized.activeScheduleId, 's1');
});
