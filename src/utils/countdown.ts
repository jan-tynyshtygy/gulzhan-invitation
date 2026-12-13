import { EVENT_DATE, EVENT_TIME } from '../constants/invitation';

export { EVENT_DATE, EVENT_TIME };

export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasStarted: boolean;
  totalRemainingMs: number;
}

/**
 * Computes the target timestamp for January 1, 2027 in the visitor's local time.
 * Uses the editable `EVENT_TIME` (HH:MM, defaults to '00:00').
 */
export function getEventTargetTimestamp(
  eventTime: string = EVENT_TIME,
  eventDate: string = EVENT_DATE
): number {
  const [yearStr, monthStr, dayStr] = eventDate.split('-');
  const [hourStr = '0', minuteStr = '0'] = eventTime.split(':');

  const year = Number(yearStr) || 2027;
  const monthIndex = (Number(monthStr) || 1) - 1;
  const day = Number(dayStr) || 1;
  const hour = Number.isFinite(Number(hourStr)) ? Number(hourStr) : 0;
  const minute = Number.isFinite(Number(minuteStr)) ? Number(minuteStr) : 0;

  return new Date(year, monthIndex, day, hour, minute, 0, 0).getTime();
}

export function calculateCountdown(
  nowMs: number,
  targetMs: number = getEventTargetTimestamp()
): CountdownSnapshot {
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      hasStarted: true,
      totalRemainingMs: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    hasStarted: false,
    totalRemainingMs: diff,
  };
}

export function formatCountdownUnit(value: number, minDigits = 2): string {
  return String(Math.max(0, Math.floor(value))).padStart(minDigits, '0');
}
