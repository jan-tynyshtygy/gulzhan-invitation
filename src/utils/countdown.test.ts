import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EVENT_TIME,
  calculateCountdown,
  formatCountdownUnit,
  getEventTargetTimestamp,
} from './countdown';

test('getEventTargetTimestamp computes January 1, 2027 14:00 in visitor local time and supports editable EVENT_TIME', () => {
  assert.equal(EVENT_TIME, '14:00');

  const defaultTarget = getEventTargetTimestamp();
  assert.equal(defaultTarget, new Date(2027, 0, 1, 14, 0, 0, 0).getTime());

  const eveningTarget = getEventTargetTimestamp('18:30');
  assert.equal(eveningTarget, new Date(2027, 0, 1, 18, 30, 0, 0).getTime());
});

test('calculateCountdown returns exact days, hours, minutes, seconds before event', () => {
  const target = getEventTargetTimestamp();
  const deltaMs = ((21 * 86400) + (5 * 3600) + (14 * 60) + 9) * 1000;
  const snap = calculateCountdown(target - deltaMs, target);

  assert.equal(snap.hasStarted, false);
  assert.equal(snap.days, 21);
  assert.equal(snap.hours, 5);
  assert.equal(snap.minutes, 14);
  assert.equal(snap.seconds, 9);
  assert.equal(formatCountdownUnit(snap.hours), '05');
  assert.equal(formatCountdownUnit(snap.seconds), '09');
});

test('calculateCountdown marks event started at or past target timestamp', () => {
  const target = getEventTargetTimestamp();
  const atExact = calculateCountdown(target, target);
  const after = calculateCountdown(target + 60_000, target);

  assert.equal(atExact.hasStarted, true);
  assert.equal(atExact.days, 0);
  assert.equal(after.hasStarted, true);
  assert.equal(after.totalRemainingMs, 0);
});
