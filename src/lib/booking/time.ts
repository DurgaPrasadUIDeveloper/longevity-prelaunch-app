import type { Day, Slot } from '@/types/booking';

/*
 * Dates and times of the booking grid. Minutes are counted from 08:00 ("m") unless a name says
 * otherwise; fasting collection (col) and advanced-test windows (labWin) count from midnight.
 * Times use the browser's clock, as on the static site.
 */

/** Opening day of the centre (14 Dec 2026). */
export const OPENING = { y: 2026, mo: 11, d: 14 } as const;
/** Fallback visit day for age checks before a date is chosen (checkout). */
export const OPENING_KEY = '2026-12-14';
/** Horizon window length and the five arrival times (8:00, 10:30, 1:00, 3:30, 6:00). */
export const HZ_MIN = 150;
export const ARRIVALS = [0, 150, 300, 450, 600] as const;
/** A session can start from 90 minutes after its guest's own Horizon arrival. */
export const HZ_FREE = 90;
/** Days that can be booked from the first bookable day. */
export const BOOKABLE_DAYS = 14;

const pad2 = (n: number) => String(n).padStart(2, '0');

/** YYYY-MM-DD of a local date. */
export const keyOf = (x: Date): string =>
  `${x.getFullYear()}-${pad2(x.getMonth() + 1)}-${pad2(x.getDate())}`;

/** "9:30 AM" for minutes after 08:00. */
export function label(m: number): string {
  const h = 8 + Math.floor(m / 60);
  return `${((h + 11) % 12) + 1}:${pad2(m % 60)} ${h < 12 ? 'AM' : 'PM'}`;
}

/** "Mon, 14 Dec" */
export const dayLabel = (key: string): string =>
  new Date(key + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

/** "Monday, 14 December" */
export const longDay = (key: string): string =>
  new Date(key + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

/** "14 Dec 2026" from an ISO time. */
export const fmtDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/** "14 Dec 2026" from a YYYY-MM-DD date of birth. */
export const fmtDob = (d: string): string => fmtDate(d + 'T00:00:00');

/** First bookable day: the opening day or today, whichever is later. */
export function firstDay(): Date {
  const o = new Date(OPENING.y, OPENING.mo, OPENING.d);
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t > o ? t : o;
}
export const firstKey = (): string => keyOf(firstDay());
export const todayKey = (): string => keyOf(new Date());
/** Today as the `max` of a date input (UTC date, as on the static site). */
export const todayIso = (): string => new Date().toISOString().slice(0, 10);

/** A start time that has already gone (or is within the hour) on today's date. */
export function gone(day: string, m: number): boolean {
  const n = new Date();
  return day === keyOf(n) && 480 + m <= n.getHours() * 60 + n.getMinutes() + 60;
}

/** The bookable days, from the first bookable day. */
export function days(n = BOOKABLE_DAYS): Day[] {
  const out: Day[] = [];
  const d = firstDay();
  for (let i = 0; i < n; i++) {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    out.push({
      key: keyOf(x),
      dow: x.toLocaleDateString('en-IN', { weekday: 'short' }),
      d: x.getDate(),
      mon: x.toLocaleDateString('en-IN', { month: 'short' }),
    });
  }
  return out;
}

/** Start times for a session, stepping by its block; nothing starts after 6 PM. */
export function times(t: { block: number }): Slot[] {
  const out: Slot[] = [];
  for (let m = 0; m <= 600; m += t.block) out.push({ m, label: label(m) });
  return out;
}

/** "8:00 AM - 10:30 AM" */
export const hzWin = (m: number): string => `${label(m)} - ${label(m + HZ_MIN)}`;

/** With a 6 PM arrival the meal is served during the visit, before 7:45 PM. */
export const mealTxt = (m: number): string =>
  m >= 600 ? 'meal served before 7:45 PM' : 'meal after your visit';

/** "6:30" for minutes from midnight (fasting collection windows). */
export const clock = (t: number): string =>
  `${((Math.floor(t / 60) + 11) % 12) + 1}:${pad2(t % 60)}`;
/** "6:30 - 7:00 AM" */
export const colTxt = (t: number): string => `${clock(t)} - ${clock(t + 30)} AM`;

/** Advanced-test home collection windows, minutes from midnight. */
export const LAB_WINS = [420, 540, 660, 840, 960] as const;
/** "7:00 AM - 9:00 AM" */
export const labTxt = (t: number): string => `${label(t - 480)} - ${label(t - 360)}`;

/** Age in whole years on a day (or today). */
export function ageOn(dob: string, day?: string | null): number {
  const b = new Date(dob + 'T00:00:00');
  const d = day ? new Date(day + 'T00:00:00') : new Date();
  let a = d.getFullYear() - b.getFullYear();
  if (d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate()))
    a--;
  return a;
}

/** Hours from now to a visit's start. */
export const hoursTo = (o: { day: string; m: number }): number =>
  (new Date(o.day + 'T00:00:00').getTime() + (480 + o.m) * 6e4 - Date.now()) / 36e5;

/** "today", "tomorrow" or "in n days". */
export function inDays(day: string): string {
  const n = Math.round((Date.parse(day) - Date.parse(todayKey())) / 864e5);
  return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`;
}

/** "Mon, 14 Dec" months later, as "14 Jun 2027" (legacy series validity). */
export function addMonths(key: string, n: number): string {
  const d = new Date(key + 'T00:00:00');
  d.setMonth(d.getMonth() + n);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Sort key for a day + minute. */
export const sortKey = (o: { day: string; m: number }): string =>
  o.day + String(o.m).padStart(4, '0');
